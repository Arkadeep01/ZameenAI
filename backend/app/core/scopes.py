"""ScopeService — object/data-scope authorization (IDOR prevention).

Scopes (minimum):
- citizen: own-record scope (scopes list on user)
- PIA/field/validator: project/assignment scope (project_ids + assignment map)
- approver: authority scope (assigned projects/cases; default: same project rule)
- executive: jurisdiction scope (read-heavy; no writes — enforced by permissions)
- admin: controlled global scope (bypass, still audited)

Fail-closed + enumeration-safe: scope denials raise 404 (RESOURCE_NOT_FOUND)
so callers cannot distinguish "missing" from "forbidden". Permission denials
remain 403 PERMISSION_DENIED (capability, not existence).

Assignment policy (C2/C8):
- FIELD_OFFICER / DESK_VALIDATOR need an explicit, active assignment row for
  the record. A project membership alone never grants record access.
- APPROVER needs an explicit authority row (fail closed even with no rows).
- Database failures deny access; they are logged and never treated as "no
  assignment" that could grant fallback access.
- Project bindings live in ``record_project_scopes`` so they never require a
  synthetic user; ``record_assignments`` only references real parents.
"""
from __future__ import annotations

import logging
from typing import Any, Optional

from fastapi import HTTPException, Request, status

from app.core.roles import APPROVER, CITIZEN, DESK_VALIDATOR, EXECUTIVE, FIELD_OFFICER, \
    PIA, SYSTEM_ADMIN

logger = logging.getLogger("zameenai.scopes")

# Roles whose authority is bounded by a project assignment. Roles outside this
# set (executive) hold jurisdiction-wide read scope and are kept write-free by
# the permission registry instead.
PROJECT_SCOPED_ROLES = (PIA, FIELD_OFFICER, DESK_VALIDATOR, APPROVER)

# Legacy/seed records that were never bound to a project belong to this
# baseline project. Stated explicitly so scope checks stay fail-closed for
# out-of-project users instead of silently allowing unknown bindings.
DEFAULT_PROJECT_ID = "1"


def _seed_allowed() -> bool:
    """Destructive seeding is a development/test-only capability."""
    from app.core.config import settings
    return bool(getattr(settings, "DEBUG", False))


def _ensure_synthetic_record(record_id: str, document_id: str = "") -> None:
    """Create a minimal controlled record so seeded rows satisfy FKs."""
    from app.database.session import _SessionFactory
    from app.database.models.land_record import LandRecord
    db = _SessionFactory()
    try:
        if db.get(LandRecord, str(record_id)) is None:
            db.add(LandRecord(id=str(record_id),
                              document_id=document_id or f"DOC-{record_id}",
                              status="EXTRACTED"))
            db.commit()
    finally:
        db.close()


def _upsert_project_scope(record_id: str, project_id: str) -> None:
    from app.database.session import _SessionFactory
    from app.database.models.access_scope import RecordProjectScope
    db = _SessionFactory()
    try:
        row = db.get(RecordProjectScope, str(record_id))
        if row is None:
            db.add(RecordProjectScope(record_id=str(record_id),
                                      project_id=str(project_id or DEFAULT_PROJECT_ID)))
        elif str(row.project_id or "") != str(project_id):
            logger.warning("record already bound to a different project",
                           extra={"record_id": str(record_id),
                                  "existing": str(row.project_id),
                                  "requested": str(project_id)})
            return
        db.commit()
    finally:
        db.close()


def seed_assignment(record_id: str, *, project_id: str = DEFAULT_PROJECT_ID,
                    assignees: Optional[list[str]] = None,
                    authority: Optional[list[str]] = None) -> None:
    """Test/seed-only helper: replace the assignment set for a record.

    Destructive replacement is gated to development/test (``DEBUG``). Runtime
    callers must use :func:`bind_record_project` / :func:`assign_record`,
    which never delete existing assignments.
    """
    if not _seed_allowed():
        raise RuntimeError(
            "seed_assignment is restricted to development/test execution")
    assignees = list(assignees or [])
    authority = list(authority or [])
    try:
        _ensure_synthetic_record(record_id)
        from app.database.session import _SessionFactory
        from app.database.models.access_scope import RecordAssignment
        db = _SessionFactory()
        try:
            removed = db.query(RecordAssignment).filter(
                RecordAssignment.record_id == str(record_id)).delete()
            db.commit()
            logger.info("seed_assignment cleared assignments",
                        extra={"record_id": str(record_id), "removed": removed})
        finally:
            db.close()
        _upsert_project_scope(record_id, str(project_id))
    except Exception:
        logger.exception("seed_assignment cleanup failed",
                         extra={"record_id": str(record_id)})
        raise
    for user_id in assignees + authority:
        role = APPROVER if user_id in authority else ""
        assign_record(record_id, user_id, role=role, project_id=str(project_id))


def assign_record(record_id: str, user_id: str, *, role: str = "",
                  project_id: Optional[str] = None) -> dict[str, Any]:
    """Assign a record to a real user, creating the assignment if needed.

    Never deletes or replaces other assignments. Raises on persistence
    failure so callers cannot report success for an unpersisted assignment.
    """
    if not user_id:
        raise ValueError("user_id is required for a record assignment")
    try:
        from app.database.session import _SessionFactory
        from app.database.models.access_scope import RecordAssignment, RecordProjectScope
        from app.database.models.land_record import LandRecord
        from app.database.models.user import User
        db = _SessionFactory()
        try:
            if db.get(LandRecord, str(record_id)) is None:
                raise ValueError(f"record does not exist: {record_id}")
            if db.get(User, str(user_id)) is None:
                raise ValueError(f"user does not exist: {user_id}")
            existing = db.query(RecordAssignment).filter(
                RecordAssignment.record_id == str(record_id),
                RecordAssignment.user_id == str(user_id),
                RecordAssignment.status == "ASSIGNED",
            ).first()
            if existing is None:
                db.add(RecordAssignment(record_id=str(record_id),
                                        user_id=str(user_id),
                                        project_id=str(project_id or DEFAULT_PROJECT_ID),
                                        assigned_by=None, status="ASSIGNED",
                                        role=role or None))
                db.commit()
            elif role:
                existing.role = role
                db.commit()
            scope = db.get(RecordProjectScope, str(record_id))
            effective_project = str((scope.project_id if scope else None)
                                    or project_id or DEFAULT_PROJECT_ID)
            rows = db.query(RecordAssignment).filter(
                RecordAssignment.record_id == str(record_id),
                RecordAssignment.status == "ASSIGNED").all()
            info = {"project_id": effective_project,
                    "assignees": [str(row.user_id) for row in rows],
                    "authority": [str(row.user_id) for row in rows
                                  if row.role == APPROVER]}
        finally:
            db.close()
    except Exception:
        logger.exception("assignment persistence failed",
                         extra={"record_id": str(record_id), "user_id": str(user_id)})
        raise
    return info


def bind_record_project(record_id: str, project_id: str = DEFAULT_PROJECT_ID,
                        document_id: str = "") -> None:
    """Persist a record's project binding (runtime, non-destructive).

    The canonical record must exist before dependent scope rows; ingestion
    creates the minimal record here when it has not been materialised yet.
    """
    if not record_id:
        return
    try:
        _ensure_synthetic_record(record_id, document_id=document_id)
        _upsert_project_scope(record_id, str(project_id or DEFAULT_PROJECT_ID))
    except Exception:
        logger.exception("record project binding failed",
                         extra={"record_id": str(record_id)})
        raise


def bind_project(project_id: str, user_id: str) -> None:
    """Record membership of a user in a project (project creator / assignee).

    A membership can only reference a real, authoritative user. Unknown
    principals are refused (logged, no access granted) rather than fabricating
    identity rows.
    """
    if not project_id or not user_id:
        return
    try:
        from app.database.session import _SessionFactory
        from app.database.models.user import User
        from app.database.models.access_scope import ProjectMember
        db = _SessionFactory()
        try:
            if db.get(User, str(user_id)) is None:
                logger.warning("refusing project membership for unknown user",
                               extra={"project_id": str(project_id),
                                      "user_id": str(user_id)})
                return
            if not db.query(ProjectMember).filter(
                    ProjectMember.project_id == str(project_id),
                    ProjectMember.user_id == str(user_id)).first():
                db.add(ProjectMember(project_id=str(project_id), user_id=str(user_id),
                                     role="MEMBER"))
                db.commit()
        finally:
            db.close()
    except Exception:
        logger.exception("project membership persistence failed",
                         extra={"project_id": str(project_id), "user_id": str(user_id)})
        raise


def project_members(project_id: str) -> set[str]:
    from app.database.session import _SessionFactory
    from app.database.models.access_scope import ProjectMember
    db = _SessionFactory()
    try:
        return {str(row.user_id) for row in db.query(ProjectMember).filter(
            ProjectMember.project_id == str(project_id)).all()}
    finally:
        db.close()


def assignment_for(record_id: str) -> Optional[dict[str, Any]]:
    from app.database.session import _SessionFactory
    from app.database.models.access_scope import RecordAssignment, RecordProjectScope
    db = _SessionFactory()
    try:
        rows = db.query(RecordAssignment).filter(
            RecordAssignment.record_id == str(record_id),
            RecordAssignment.status == "ASSIGNED").all()
        scope = db.get(RecordProjectScope, str(record_id))
        if not rows and scope is None:
            return None
        proj = str((scope.project_id if scope else None)
                   or (rows[0].project_id if rows else None)
                   or DEFAULT_PROJECT_ID)
        return {
            "assignees": [str(row.user_id) for row in rows],
            "authority": [str(row.user_id) for row in rows if row.role == APPROVER],
            "project_id": proj,
        }
    finally:
        db.close()


def _project_in_scope(user: dict[str, Any], project_id: Optional[str],
                      request: Request | None = None) -> None:
    """Strict project membership check for PROJECT_SCOPED_ROLES (fail closed)."""
    if user.get("role") not in PROJECT_SCOPED_ROLES:
        return  # jurisdiction-scoped read roles (executive) handled by permissions
    target = str(project_id)
    assigned = {str(p) for p in user.get("project_ids", [])}
    try:
        members = project_members(target)
    except Exception:
        # A database failure must never grant access.
        logger.exception("project scope lookup failed; denying",
                         extra={"project_id": target, "user_id": user.get("id")})
        raise _not_found(request)
    if user.get("id") in members or target in assigned:
        return
    raise _not_found(request)


def _not_found(request: Request | None = None) -> HTTPException:
    rid = getattr(getattr(request, "state", None), "request_id", None)
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                         detail={"code": "RESOURCE_NOT_FOUND",
                                 "message": "Resource not found",
                                 "request_id": rid})


class ScopeService:
    @staticmethod
    def check(user: dict[str, Any], *, owner_id: Optional[str] = None,
              project_id: Optional[str] = None,
              record_id: Optional[str] = None,
              parcel_id: Optional[str] = None,
              document_id: Optional[str] = None,
              request: Request | None = None) -> None:
        role = user.get("role", "")
        if role == SYSTEM_ADMIN:
            return  # controlled global scope (audited by callers)
        if role == CITIZEN:
            allowed = set(user.get("scopes", []))
            targets = [t for t in (record_id, owner_id, document_id, parcel_id) if t]
            if not targets:
                return  # list endpoints filter separately; no specific object to leak
            if not any(t in allowed for t in targets):
                raise _not_found(request)
            return
        # Non-citizen scoped roles: strict project membership, then assignment.
        if project_id is not None:
            _project_in_scope(user, project_id, request)
            return
        if record_id is not None:
            try:
                info = assignment_for(record_id)
            except Exception:
                logger.exception("record scope lookup failed; denying",
                                 extra={"record_id": str(record_id),
                                        "user_id": user.get("id")})
                raise _not_found(request)
            effective_project = str((info or {}).get("project_id") or DEFAULT_PROJECT_ID)
            _project_in_scope(user, effective_project, request)
            if role in (FIELD_OFFICER, DESK_VALIDATOR):
                # Explicit active assignment required; no project-wide fallback.
                if info is None or user.get("id") not in set(info.get("assignees", [])):
                    raise _not_found(request)
                return
            if role == APPROVER:
                # Approver must be explicitly listed in the authority list.
                if info is None or user.get("id") not in set(info.get("authority", [])):
                    raise _not_found(request)
                return
            # PIA: project membership is sufficient (assignment optional).
            return
        return

    @staticmethod
    def filter_records(user: dict[str, Any], record_ids: list[str]) -> list[str]:
        """Filter a candidate id list to in-scope ids (for list endpoints)."""
        role = user.get("role", "")
        if role == SYSTEM_ADMIN or role == EXECUTIVE:
            return list(record_ids)
        if role == CITIZEN:
            allowed = set(user.get("scopes", []))
            return [r for r in record_ids if r in allowed]
        if role not in PROJECT_SCOPED_ROLES:
            return []
        out = []
        for r in record_ids:
            try:
                info = assignment_for(r)
                effective_project = str((info or {}).get("project_id") or DEFAULT_PROJECT_ID)
                _project_in_scope(user, effective_project)
            except Exception:
                continue
            if role in (FIELD_OFFICER, DESK_VALIDATOR):
                if info is None or user.get("id") not in set(info.get("assignees", [])):
                    continue
            elif role == APPROVER:
                if info is None or user.get("id") not in set(info.get("authority", [])):
                    continue
            out.append(r)
        return out
