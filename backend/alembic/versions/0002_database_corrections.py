"""Database corrections: canonical fields, scope, GIS, and acquisition records.

Revision ID: 0002
Revises: 0001
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute("ALTER TABLE extracted_fields ALTER COLUMN record_id DROP NOT NULL")
    op.add_column("documents", sa.Column("original_filename", sa.String(512), nullable=True))
    op.add_column("documents", sa.Column("content_type", sa.String(128), nullable=True))
    op.add_column("documents", sa.Column("owner_id", sa.String(64), nullable=True))
    op.add_column("documents", sa.Column("status", sa.String(32), nullable=False,
                                         server_default="UPLOADED"))
    op.execute("UPDATE documents SET original_filename = filename WHERE original_filename IS NULL")
    op.execute("UPDATE documents SET content_type = mime_type WHERE content_type IS NULL")

    op.add_column("land_records", sa.Column("khasra", sa.String(50), nullable=True))
    op.add_column("land_records", sa.Column("khata", sa.String(50), nullable=True))
    op.add_column("land_records", sa.Column("village", sa.String(100), nullable=True))
    op.add_column("land_records", sa.Column("district", sa.String(100), nullable=True))
    op.add_column("land_records", sa.Column("state", sa.String(100), nullable=True))
    op.add_column("land_records", sa.Column("owner_name", sa.String(150), nullable=True))
    op.add_column("land_records", sa.Column("area", sa.Float(), nullable=True))
    op.add_column("land_records", sa.Column("area_unit", sa.String(32), nullable=True))
    op.add_column("land_records", sa.Column("canonical_json", postgresql.JSONB(), nullable=True))
    op.create_index("ix_land_records_khasra", "land_records", ["khasra"])
    op.create_index("ix_land_records_khata", "land_records", ["khata"])
    op.create_index("ix_land_records_village", "land_records", ["village"])
    op.create_index("ix_land_records_district", "land_records", ["district"])
    op.create_index("ix_land_records_owner_name", "land_records", ["owner_name"])
    op.create_unique_constraint("uq_land_records_document_id", "land_records", ["document_id"])

    op.add_column("extracted_fields", sa.Column("job_id", sa.String(64), nullable=True))
    op.add_column("extracted_fields", sa.Column("canonical_field_name", sa.String(256), nullable=True))
    op.add_column("extracted_fields", sa.Column("value", sa.Text(), nullable=True))
    op.add_column("extracted_fields", sa.Column("bounding_box", postgresql.JSONB(), nullable=True))
    op.add_column("extracted_fields", sa.Column("status", sa.String(32), nullable=False,
                                                 server_default="EXTRACTED"))
    op.add_column("extracted_fields", sa.Column("last_changed_by", sa.String(64), nullable=True))
    op.add_column("extracted_fields", sa.Column("last_changed_at", sa.DateTime(timezone=True),
                                                 server_default=sa.func.now()))
    op.execute("""
        UPDATE extracted_fields
        SET canonical_field_name = field_name,
            value = COALESCE(normalized_value, raw_value),
            last_changed_at = COALESCE(last_changed_at, NOW())
    """)
    op.create_foreign_key("fk_extracted_fields_job", "extracted_fields", "digitization_jobs",
                          ["job_id"], ["id"])

    op.create_table(
        "field_corrections",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("field_id", sa.Integer(), sa.ForeignKey("extracted_fields.id",
                                                          ondelete="CASCADE"),
                  nullable=False, index=True),
        sa.Column("old_value", sa.Text(), nullable=True),
        sa.Column("new_value", sa.Text(), nullable=True),
        sa.Column("reason", sa.Text(), nullable=True),
        sa.Column("user_id", sa.String(64), nullable=True),
        sa.Column("timestamp", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), index=True),
    )

    op.add_column("land_parcels", sa.Column("plot_no", sa.String(50), nullable=True))
    op.add_column("land_parcels", sa.Column("state", sa.String(100), nullable=True))
    op.add_column("land_parcels", sa.Column("block", sa.String(100), nullable=True))
    op.add_column("land_parcels", sa.Column("mouza", sa.String(100), nullable=True))
    op.add_column("land_parcels", sa.Column("area_value", sa.Float(), nullable=True))
    op.add_column("land_parcels", sa.Column("area_unit", sa.String(32), nullable=True))
    op.add_column("land_parcels", sa.Column("normalized_khasra", sa.String(50), nullable=True))
    op.add_column("land_parcels", sa.Column("normalized_khata", sa.String(50), nullable=True))
    op.execute("UPDATE land_parcels SET area_value = area, area_unit = 'acre', "
               "plot_no = khasra_no, normalized_khasra = UPPER(REGEXP_REPLACE(khasra_no, '[^0-9A-Za-z]', '', 'g')), "
               "normalized_khata = UPPER(REGEXP_REPLACE(COALESCE(khata_no, ''), '[^0-9A-Za-z]', '', 'g'))")
    op.create_index("ix_land_parcels_normalized_khasra", "land_parcels", ["normalized_khasra"])
    op.create_index("ix_land_parcels_normalized_khata", "land_parcels", ["normalized_khata"])
    op.create_index("ix_land_parcels_state", "land_parcels", ["state"])

    op.add_column("land_record_parcel_links", sa.Column("status", sa.String(32), nullable=False,
                                                        server_default="PROPOSED"))
    op.add_column("land_record_parcel_links", sa.Column("confirmed_by", sa.String(64), nullable=True))
    op.add_column("land_record_parcel_links", sa.Column("confirmed_at", sa.DateTime(timezone=True),
                                                        nullable=True))
    op.create_unique_constraint("uq_record_parcel_pair", "land_record_parcel_links",
                                ["record_id", "parcel_id"])
    op.create_check_constraint("ck_land_record_parcel_match_confidence",
                               "land_record_parcel_links",
                               "confidence IS NULL OR (confidence >= 0 AND confidence <= 1)")

    op.create_table(
        "project_members",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("project_id", sa.String(64), nullable=False),
        sa.Column("user_id", sa.String(64), sa.ForeignKey("users.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("role", sa.String(64), nullable=False),
        sa.UniqueConstraint("project_id", "user_id", name="uq_project_member"),
    )
    op.create_index("ix_project_members_project_id", "project_members", ["project_id"])
    op.create_index("ix_project_members_user_id", "project_members", ["user_id"])

    op.create_table(
        "record_assignments",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("record_id", sa.String(64), sa.ForeignKey("land_records.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("user_id", sa.String(64), sa.ForeignKey("users.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("assigned_by", sa.String(64), nullable=True),
        sa.Column("status", sa.String(32), nullable=False, server_default="ASSIGNED"),
        sa.Column("due_date", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_index("ix_record_assignments_record_id", "record_assignments", ["record_id"])
    op.create_index("ix_record_assignments_user_id", "record_assignments", ["user_id"])

    op.create_table(
        "field_assignments",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("case_id", sa.String(64), sa.ForeignKey("acquisition_cases.id", ondelete="CASCADE"),
                  nullable=True),
        sa.Column("parcel_id", sa.Integer(), sa.ForeignKey("land_parcels.id", ondelete="CASCADE"),
                  nullable=True),
        sa.Column("field_officer_id", sa.String(64), sa.ForeignKey("users.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("assigned_by", sa.String(64), nullable=True),
        sa.Column("status", sa.String(32), nullable=False, server_default="ASSIGNED"),
        sa.Column("due_date", sa.DateTime(timezone=True), nullable=True),
    )

    op.create_table(
        "record_owners",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("record_id", sa.String(64), sa.ForeignKey("land_records.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("owner_user_id", sa.String(64), sa.ForeignKey("users.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("bound_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.UniqueConstraint("record_id", "owner_user_id", name="uq_record_owner"),
    )
    op.create_index("ix_record_owners_record_id", "record_owners", ["record_id"])
    op.create_index("ix_record_owners_owner_user_id", "record_owners", ["owner_user_id"])

    op.create_foreign_key("fk_acquisition_cases_project", "acquisition_cases",
                          "acquisition_projects", ["project_id"], ["id"])
    op.create_foreign_key("fk_acquisition_cases_record", "acquisition_cases",
                          "land_records", ["record_id"], ["id"])
    op.create_foreign_key("fk_acquisition_cases_owner", "acquisition_cases",
                          "users", ["owner_id"], ["id"])
    op.execute("ALTER TABLE acquisition_cases ALTER COLUMN parcel_id TYPE INTEGER USING NULLIF(parcel_id, '')::INTEGER")
    op.create_foreign_key("fk_acquisition_cases_parcel", "acquisition_cases",
                          "land_parcels", ["parcel_id"], ["id"])

    op.create_table(
        "case_queries",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("case_id", sa.String(64), sa.ForeignKey("acquisition_cases.id", ondelete="CASCADE"),
                  nullable=False, index=True),
        sa.Column("raised_by", sa.String(64), nullable=False),
        sa.Column("question", sa.Text(), nullable=False),
        sa.Column("response", sa.Text(), nullable=True),
        sa.Column("responded_by", sa.String(64), nullable=True),
        sa.Column("status", sa.String(32), nullable=False, server_default="OPEN", index=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("responded_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_table(
        "fund_deposits",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("case_id", sa.String(64), sa.ForeignKey("acquisition_cases.id", ondelete="CASCADE"),
                  nullable=True),
        sa.Column("project_id", sa.String(64), sa.ForeignKey("acquisition_projects.id", ondelete="CASCADE"),
                  nullable=True),
        sa.Column("amount", sa.Numeric(18, 2), nullable=False),
        sa.Column("reference", sa.String(128), nullable=False),
        sa.Column("deposited_by", sa.String(64), nullable=True),
        sa.Column("verified_by", sa.String(64), nullable=True),
        sa.Column("status", sa.String(32), nullable=False, server_default="PENDING"),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_table(
        "objection_hearings",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("objection_id", sa.String(64), sa.ForeignKey("objections.id", ondelete="CASCADE"),
                  nullable=False, index=True),
        sa.Column("scheduled_date", sa.DateTime(timezone=True), nullable=False),
        sa.Column("outcome", sa.String(64), nullable=True),
        sa.Column("decided_by", sa.String(64), nullable=True),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_table(
        "award_components",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("compensation_id", sa.String(64),
                  sa.ForeignKey("compensations.id", ondelete="CASCADE"),
                  nullable=False, index=True),
        sa.Column("component_name", sa.String(128), nullable=False),
        sa.Column("amount", sa.Numeric(18, 2), nullable=False),
        sa.Column("basis", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    op.execute("""
        CREATE OR REPLACE FUNCTION zameenai_reject_audit_mutation()
        RETURNS TRIGGER AS $$
        BEGIN
            RAISE EXCEPTION 'audit_events is append-only';
        END;
        $$ LANGUAGE plpgsql
    """)
    op.execute("""
        CREATE TRIGGER audit_events_append_only_update
        BEFORE UPDATE OR DELETE ON audit_events
        FOR EACH ROW EXECUTE FUNCTION zameenai_reject_audit_mutation()
    """)


def downgrade() -> None:
    op.execute("DROP TRIGGER IF EXISTS audit_events_append_only_update ON audit_events")
    op.execute("DROP FUNCTION IF EXISTS zameenai_reject_audit_mutation()")
    op.drop_table("award_components")
    op.drop_table("objection_hearings")
    op.drop_table("fund_deposits")
    op.drop_table("case_queries")
    op.drop_constraint("fk_acquisition_cases_parcel", "acquisition_cases", type_="foreignkey")
    op.execute("ALTER TABLE acquisition_cases ALTER COLUMN parcel_id TYPE VARCHAR(128) USING parcel_id::TEXT")
    op.drop_constraint("fk_acquisition_cases_owner", "acquisition_cases", type_="foreignkey")
    op.drop_constraint("fk_acquisition_cases_record", "acquisition_cases", type_="foreignkey")
    op.drop_constraint("fk_acquisition_cases_project", "acquisition_cases", type_="foreignkey")
    op.drop_table("record_owners")
    op.drop_table("field_assignments")
    op.drop_table("record_assignments")
    op.drop_table("project_members")
    op.drop_constraint("uq_record_parcel_pair", "land_record_parcel_links", type_="unique")
    op.drop_constraint("ck_land_record_parcel_match_confidence", "land_record_parcel_links",
                       type_="check")
    op.drop_column("land_record_parcel_links", "confirmed_at")
    op.drop_column("land_record_parcel_links", "confirmed_by")
    op.drop_column("land_record_parcel_links", "status")
    op.drop_index("ix_land_parcels_state", table_name="land_parcels")
    op.drop_index("ix_land_parcels_normalized_khata", table_name="land_parcels")
    op.drop_index("ix_land_parcels_normalized_khasra", table_name="land_parcels")
    op.drop_column("land_parcels", "normalized_khata")
    op.drop_column("land_parcels", "normalized_khasra")
    op.drop_column("land_parcels", "area_unit")
    op.drop_column("land_parcels", "area_value")
    op.drop_column("land_parcels", "mouza")
    op.drop_column("land_parcels", "block")
    op.drop_column("land_parcels", "state")
    op.drop_column("land_parcels", "plot_no")
    op.drop_table("field_corrections")
    op.drop_constraint("fk_extracted_fields_job", "extracted_fields", type_="foreignkey")
    op.drop_column("extracted_fields", "last_changed_at")
    op.drop_column("extracted_fields", "last_changed_by")
    op.drop_column("extracted_fields", "status")
    op.drop_column("extracted_fields", "bounding_box")
    op.drop_column("extracted_fields", "value")
    op.drop_column("extracted_fields", "canonical_field_name")
    op.drop_column("extracted_fields", "job_id")
    op.drop_constraint("uq_land_records_document_id", "land_records", type_="unique")
    op.drop_index("ix_land_records_owner_name", table_name="land_records")
    op.drop_index("ix_land_records_district", table_name="land_records")
    op.drop_index("ix_land_records_village", table_name="land_records")
    op.drop_index("ix_land_records_khata", table_name="land_records")
    op.drop_index("ix_land_records_khasra", table_name="land_records")
    op.drop_column("land_records", "canonical_json")
    op.drop_column("land_records", "area_unit")
    op.drop_column("land_records", "area")
    op.drop_column("land_records", "owner_name")
    op.drop_column("land_records", "state")
    op.drop_column("land_records", "district")
    op.drop_column("land_records", "village")
    op.drop_column("land_records", "khata")
    op.drop_column("land_records", "khasra")
    op.drop_column("documents", "status")
    op.drop_column("documents", "owner_id")
    op.drop_column("documents", "content_type")
    op.drop_column("documents", "original_filename")
