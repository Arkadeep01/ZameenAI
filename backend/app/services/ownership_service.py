"""PostgreSQL-backed citizen record ownership registry."""
from __future__ import annotations

def register_record(*, record_id: str, document_id: str = "", job_id: str = "",
                    owner_id: str = "", owner_username: str = "",
                    project_id: str = "1") -> None:
    if not record_id:
        return
    try:
        from app.database.session import _SessionFactory
        from app.database.models.access_scope import RecordOwner
        db = _SessionFactory()
        try:
            if owner_id:
                existing = db.query(RecordOwner).filter(
                    RecordOwner.record_id == str(record_id),
                    RecordOwner.owner_user_id == str(owner_id),
                ).first()
                if existing is None:
                    db.add(RecordOwner(record_id=str(record_id), owner_user_id=str(owner_id)))
                    db.commit()
        finally:
            db.close()
    except Exception:
        pass
    try:
        from app.core.scopes import bind_record_project

        bind_record_project(record_id, project_id=str(project_id or "1"),
                            document_id=document_id)
    except Exception:
        import logging
        logging.getLogger("zameenai.ownership").exception(
            "record project binding failed", extra={"record_id": str(record_id)})


def owner_of(record_id: str) -> dict | None:
    try:
        from app.database.session import _SessionFactory
        from app.database.models.access_scope import RecordOwner
        db = _SessionFactory()
        try:
            row = db.query(RecordOwner).filter(RecordOwner.record_id == str(record_id)).first()
            if row:
                return {"record_id": record_id, "owner_id": row.owner_user_id,
                        "owner_username": "", "project_id": "1"}
        finally:
            db.close()
    except Exception:
        pass
    return None


def owned_records_for(user_id: str, username: str = "") -> list[str]:
    try:
        from app.database.session import _SessionFactory
        from app.database.models.access_scope import RecordOwner
        db = _SessionFactory()
        try:
            rows = db.query(RecordOwner).filter(RecordOwner.owner_user_id == str(user_id)).all()
            if rows:
                return [str(row.record_id) for row in rows]
        finally:
            db.close()
    except Exception:
        pass
    return []


def is_owner(user_id: str, username: str, record_id: str) -> bool:
    info = owner_of(record_id)
    if not info:
        return False
    return info.get("owner_id") == user_id or \
        (bool(username) and info.get("owner_username") == username)
