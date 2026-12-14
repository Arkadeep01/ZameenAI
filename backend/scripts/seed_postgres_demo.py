"""Seed local demo users, project memberships, a citizen record, and demo parcels.

Passwords are read from the environment; no credentials are committed.
"""
from __future__ import annotations

import os
import secrets
import uuid

from sqlalchemy import text
from geoalchemy2.elements import WKTElement

from app.database.session import _SessionFactory
from app.database.models.user import User
from app.database.models.project import Project
from app.database.models.land_record import LandRecord
from app.database.models.parcel import LandParcel
from app.database.models.access_scope import ProjectMember, RecordOwner
from app.core.security import hash_password


ROLES = (
    "system_admin", "pia", "field_officer", "desk_validator",
    "approver", "executive", "citizen",
)


def main() -> None:
    db = _SessionFactory()
    generated = {}
    try:
        project = db.query(Project).filter(Project.project_code == "DEMO-PIA-001").first()
        if project is None:
            project = Project(project_code="DEMO-PIA-001", project_name="ZameenAI Demo Corridor",
                              project_type="ROAD", state="Demo State",
                              district="Demo District", status="Planning")
            db.add(project)
            db.flush()

        users = {}
        for role in ROLES:
            username = f"demo-{role}"
            user = db.query(User).filter(User.username == username).first()
            if user is None:
                password = os.getenv(f"SEED_{role.upper()}_PASSWORD") or secrets.token_urlsafe(12)
                user = User(id=f"USR-{uuid.uuid4().hex[:12].upper()}",
                            username=username, password_hash=hash_password(password),
                            role=role, is_active=True)
                generated[username] = password
                db.add(user)
                db.flush()
            users[role] = user
            if role != "executive":
                if not db.query(ProjectMember).filter(
                        ProjectMember.project_id == str(project.id),
                        ProjectMember.user_id == user.id).first():
                    db.add(ProjectMember(project_id=str(project.id), user_id=user.id, role=role))

        record = db.query(LandRecord).filter(LandRecord.id == "REC-DEMO-001").first()
        if record is None:
            record = LandRecord(id="REC-DEMO-001", document_id="DOC-DEMO-001",
                                status="VERIFIED", khasra="KH-001", khata="KT-001",
                                village="Demo Village", district="Demo District",
                                state="Demo State", owner_name="Demo Citizen",
                                area=1.25, area_unit="acre", canonical_json={"demo": True})
            db.add(record)
            db.flush()

        if not db.query(RecordOwner).filter(
                RecordOwner.record_id == record.id,
                RecordOwner.owner_user_id == users["citizen"].id).first():
            db.add(RecordOwner(record_id=record.id,
                               owner_user_id=users["citizen"].id))

        for index in range(1, 11):
            code = f"DEMO-PARCEL-{index:02d}"
            if db.query(LandParcel).filter(LandParcel.parcel_code == code).first():
                continue
            lon = 77.20 + index * 0.002
            lat = 28.60 + index * 0.001
            geom = (
                f"MULTIPOLYGON((({lon - 0.0004} {lat - 0.0004},"
                f"{lon + 0.0004} {lat - 0.0004},"
                f"{lon + 0.0004} {lat + 0.0004},"
                f"{lon - 0.0004} {lat + 0.0004},"
                f"{lon - 0.0004} {lat - 0.0004})))"
            )
            parcel = LandParcel(
                parcel_code=code, khasra_no=f"KH-{index:03d}",
                khata_no=f"KT-{index:03d}", owner_name="Demo Landowner",
                area=1.0, village="Demo Village", tehsil="Demo Block",
                district="Demo District", project_id=project.id,
                land_classification="Agricultural",
                acquisition_status="Not Notified",
                verification_status="Pending",
                plot_no=f"P-{index:03d}", state="Demo State",
                block="Demo Block", mouza="Demo Mouza",
                area_value=1.0, area_unit="acre",
                normalized_khasra=f"KH{index:03d}",
                normalized_khata=f"KT{index:03d}",
                geometry=WKTElement(geom, srid=4326),
            )
            db.add(parcel)
            db.flush()
            db.execute(text(
                "UPDATE land_parcels SET geometry = ST_GeomFromText(:geom, 4326) "
                "WHERE id = :id"
            ), {"geom": geom, "id": parcel.id})

        db.commit()
        print("Demo seed complete.")
        for username, password in generated.items():
            print(f"{username}={password}")
    finally:
        db.close()


if __name__ == "__main__":
    main()
