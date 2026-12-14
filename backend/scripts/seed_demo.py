"""Idempotent PostgreSQL/PostGIS demo seed.

Passwords come from SEED_*_PASSWORD. Generated passwords are printed once.
"""
from __future__ import annotations

import os
import secrets
import uuid

from geoalchemy2.elements import WKTElement

from app.core.security import hash_password
from app.database.session import _SessionFactory
from app.database.models.user import User
from app.database.models.project import Project
from app.database.models.land_record import LandRecord
from app.database.models.parcel import LandParcel
from app.database.models.parcel_link import LandRecordParcelLink
from app.database.models.access_scope import (
    FieldAssignment,
    ProjectMember,
    RecordOwner,
)


ROLES = (
    "system_admin",
    "pia",
    "field_officer",
    "desk_validator",
    "approver",
    "executive",
    "citizen",
)


def main() -> None:
    db = _SessionFactory()
    generated: dict[str, str] = {}
    try:
        project = db.query(Project).filter(Project.project_code == "DEMO-R2-001").first()
        if project is None:
            project = Project(
                project_code="DEMO-R2-001",
                project_name="ZameenAI Round 2 Demo",
                project_type="CORRIDOR",
                authority="Demo PIA",
                state="Demo State",
                district="Demo District",
                status="Planning",
            )
            db.add(project)
            db.flush()

        users: dict[str, User] = {}
        for role in ROLES:
            username = f"demo-{role}"
            user = db.query(User).filter(User.username == username).first()
            if user is None:
                password = os.getenv(f"SEED_{role.upper()}_PASSWORD") or secrets.token_urlsafe(16)
                user = User(
                    id=f"USR-{uuid.uuid4().hex[:12].upper()}",
                    username=username,
                    password_hash=hash_password(password),
                    role=role,
                    is_active=True,
                )
                db.add(user)
                db.flush()
                generated[username] = password
            users[role] = user

            if role != "executive":
                member = db.query(ProjectMember).filter(
                    ProjectMember.project_id == str(project.id),
                    ProjectMember.user_id == user.id,
                ).first()
                if member is None:
                    db.add(ProjectMember(
                        project_id=str(project.id),
                        user_id=user.id,
                        role=role,
                    ))

        record = db.query(LandRecord).filter(LandRecord.id == "REC-DEMO-R2-001").first()
        if record is None:
            record = LandRecord(
                id="REC-DEMO-R2-001",
                document_id="DOC-DEMO-R2-001",
                status="VERIFIED",
                confidence=0.95,
                completeness=0.95,
                khasra="KH-R2-001",
                khata="KT-R2-001",
                village="Demo Village",
                district="Demo District",
                state="Demo State",
                owner_name="Demo Citizen",
                area=1.25,
                area_unit="acre",
                canonical_json={"demo": True, "land": {"khasra_number": "KH-R2-001"}},
            )
            db.add(record)
            db.flush()

        owner = db.query(RecordOwner).filter(
            RecordOwner.record_id == record.id,
            RecordOwner.owner_user_id == users["citizen"].id,
        ).first()
        if owner is None:
            db.add(RecordOwner(
                record_id=record.id,
                owner_user_id=users["citizen"].id,
            ))

        parcel = db.query(LandParcel).filter(
            LandParcel.parcel_code == "DEMO-R2-PARCEL-001"
        ).first()
        if parcel is None:
            wkt = (
                "MULTIPOLYGON((("
                "77.2016 28.6006,"
                "77.2024 28.6006,"
                "77.2024 28.6014,"
                "77.2016 28.6014,"
                "77.2016 28.6006"
                ")))"
            )
            parcel = LandParcel(
                parcel_code="DEMO-R2-PARCEL-001",
                khasra_no="KH-R2-001",
                khata_no="KT-R2-001",
                owner_name="Demo Citizen",
                area=1.25,
                village="Demo Village",
                tehsil="Demo Block",
                district="Demo District",
                state="Demo State",
                project_id=project.id,
                block="Demo Block",
                mouza="Demo Mouza",
                plot_no="P-R2-001",
                area_value=1.25,
                area_unit="acre",
                normalized_khasra="KHR2001",
                normalized_khata="KTR2001",
                acquisition_status="Not Notified",
                verification_status="Pending",
                land_classification="Agricultural",
                geometry=WKTElement(wkt, srid=4326),
            )
            db.add(parcel)
            db.flush()

        link = db.query(LandRecordParcelLink).filter(
            LandRecordParcelLink.record_id == record.id,
            LandRecordParcelLink.parcel_id == parcel.id,
        ).first()
        if link is None:
            db.add(LandRecordParcelLink(
                record_id=record.id,
                parcel_id=parcel.id,
                parcel_code=parcel.parcel_code,
                project_id=project.id,
                match_method="IDENTIFIER",
                confidence=0.95,
                status="PROPOSED",
                created_by="seed_demo",
            ))

        assignment = db.query(FieldAssignment).filter(
            FieldAssignment.case_id.is_(None),
            FieldAssignment.parcel_id == parcel.id,
            FieldAssignment.field_officer_id == users["field_officer"].id,
        ).first()
        if assignment is None:
            db.add(FieldAssignment(
                parcel_id=parcel.id,
                field_officer_id=users["field_officer"].id,
                assigned_by="seed_demo",
                status="ASSIGNED",
            ))

        db.commit()
        print("Demo seed complete")
        for username, password in generated.items():
            print(f"GENERATED_PASSWORD {username}={password}")
    finally:
        db.close()


if __name__ == "__main__":
    main()
