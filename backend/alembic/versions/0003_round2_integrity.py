"""Round 2 database integrity corrections."""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa


revision = "0003"
down_revision = "0002"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute("""
        ALTER TABLE record_assignments
        ADD COLUMN IF NOT EXISTS role VARCHAR(64)
    """)
    op.execute("""
        UPDATE documents d
        SET owner_id = NULL
        WHERE owner_id IS NOT NULL
          AND NOT EXISTS (SELECT 1 FROM users u WHERE u.id = d.owner_id)
    """)
    op.execute("""
        DELETE FROM land_record_parcel_links l
        WHERE NOT EXISTS (SELECT 1 FROM land_records r WHERE r.id = l.record_id)
    """)
    op.execute("""
        DELETE FROM land_record_parcel_links l
        WHERE l.parcel_id IS NOT NULL
          AND NOT EXISTS (SELECT 1 FROM land_parcels p WHERE p.id = l.parcel_id)
    """)
    op.create_foreign_key(
        "fk_documents_owner", "documents", "users",
        ["owner_id"], ["id"], ondelete="SET NULL")
    op.create_foreign_key(
        "fk_land_record_parcel_links_record", "land_record_parcel_links",
        "land_records", ["record_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "fk_land_record_parcel_links_parcel", "land_record_parcel_links",
        "land_parcels", ["parcel_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "fk_compensations_case", "compensations", "acquisition_cases",
        ["case_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "fk_objections_case", "objections", "acquisition_cases",
        ["case_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "fk_possessions_case", "possessions", "acquisition_cases",
        ["case_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "fk_acquisition_notices_case", "acquisition_notices", "acquisition_cases",
        ["case_id"], ["id"], ondelete="CASCADE")
    op.create_check_constraint(
        "ck_land_record_parcel_status", "land_record_parcel_links",
        "status IN ('PROPOSED','CONFIRMED','REJECTED','AMBIGUOUS')")
    op.create_check_constraint(
        "ck_land_record_parcel_method", "land_record_parcel_links",
        "match_method IN ('MANUAL','IDENTIFIER','SPATIAL')")
    op.create_check_constraint(
        "ck_field_assignments_target", "field_assignments",
        "(case_id IS NOT NULL) OR (parcel_id IS NOT NULL)")


def downgrade() -> None:
    op.execute("ALTER TABLE record_assignments DROP COLUMN IF EXISTS role")
    op.drop_constraint("ck_field_assignments_target", "field_assignments", type_="check")
    op.drop_constraint("ck_land_record_parcel_method", "land_record_parcel_links", type_="check")
    op.drop_constraint("ck_land_record_parcel_status", "land_record_parcel_links", type_="check")
    op.drop_constraint("fk_acquisition_notices_case", "acquisition_notices", type_="foreignkey")
    op.drop_constraint("fk_possessions_case", "possessions", type_="foreignkey")
    op.drop_constraint("fk_objections_case", "objections", type_="foreignkey")
    op.drop_constraint("fk_compensations_case", "compensations", type_="foreignkey")
    op.drop_constraint("fk_land_record_parcel_links_parcel", "land_record_parcel_links", type_="foreignkey")
    op.drop_constraint("fk_land_record_parcel_links_record", "land_record_parcel_links", type_="foreignkey")
    op.drop_constraint("fk_documents_owner", "documents", type_="foreignkey")
