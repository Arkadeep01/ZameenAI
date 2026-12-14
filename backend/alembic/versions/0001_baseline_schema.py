"""Migration 0001 — baseline schema + PostGIS extension.

Creates the current domain schema as it stands in ``app.database.models`` on a
fresh PostgreSQL + PostGIS database, plus the PostGIS extension. The schema is
owned by Alembic from here on; runtime code must not call ``create_all``.

Tables (portable):
  users, documents, digitization_jobs, pipeline_phase_executions,
  land_records, extracted_fields, hitl_reviews, audit_events, notifications,
  land_record_parcel_links, revoked_tokens

PostGIS tables:
  land_parcels (geometry MultiPolygon 4326 + GIST index + validity check),
  projects

Acquisition tables:
  acquisition_projects, acquisition_cases, compensations, rnr_packages,
  acquisition_notices, objections, possessions, record_freezes
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # PostGIS extension must exist before any geometry column.
    op.execute("CREATE EXTENSION IF NOT EXISTS postgis")

    # ---- portable tables -------------------------------------------------
    op.create_table(
        "users",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("username", sa.String(150), unique=True, nullable=False, index=True),
        sa.Column("password_hash", sa.String(255), nullable=False),
        sa.Column("role", sa.String(64), nullable=False, index=True),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "documents",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("ingestion_id", sa.String(64), nullable=False, index=True),
        sa.Column("filename", sa.String(512), nullable=False),
        sa.Column("mime_type", sa.String(128), nullable=True),
        sa.Column("size_bytes", sa.Integer(), nullable=True),
        sa.Column("sha256", sa.String(128), nullable=True, index=True),
        sa.Column("stored_path", sa.Text(), nullable=True),
        sa.Column("created_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "land_records",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("document_id", sa.String(64), nullable=True, index=True),
        sa.Column("job_id", sa.String(64), nullable=True, index=True),
        sa.Column("document_type", sa.String(128), nullable=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="PENDING", index=True),
        sa.Column("confidence", sa.Float(), nullable=True),
        sa.Column("completeness", sa.Float(), nullable=True),
        sa.Column("payload", sa.Text(), nullable=True),
        sa.Column("verified_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "projects",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column("project_code", sa.String(50), unique=True, nullable=False, index=True),
        sa.Column("project_name", sa.String(200), nullable=False),
        sa.Column("project_type", sa.String(100), nullable=True),
        sa.Column("authority", sa.String(150), nullable=True),
        sa.Column("state", sa.String(100), nullable=False),
        sa.Column("district", sa.String(100), nullable=False),
        sa.Column("status", sa.String(50), nullable=False, server_default="Planning"),
        sa.Column("start_date", sa.Date(), nullable=True),
        sa.Column("target_date", sa.Date(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "digitization_jobs",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("document_id", sa.String(64), nullable=False, index=True),
        sa.Column("ingestion_id", sa.String(64), nullable=False),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="QUEUED", index=True),
        sa.Column("current_phase", sa.String(64), nullable=True),
        sa.Column("error_code", sa.String(128), nullable=True),
        sa.Column("error_message", sa.Text(), nullable=True),
        sa.Column("created_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
        sa.ForeignKeyConstraint(["document_id"], ["documents.id"]),
    )

    op.create_table(
        "pipeline_phase_executions",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("job_id", sa.String(64), nullable=False, index=True),
        sa.Column("phase", sa.String(64), nullable=False, index=True),
        sa.Column("status", sa.String(32), nullable=False, index=True),
        sa.Column("attempt", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("error_code", sa.String(128), nullable=True),
        sa.Column("error_message", sa.Text(), nullable=True),
        sa.Column("artifact_ref", sa.Text(), nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("finished_at", sa.DateTime(timezone=True), nullable=True),
        sa.ForeignKeyConstraint(["job_id"], ["digitization_jobs.id"]),
    )

    op.create_table(
        "extracted_fields",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("field_name", sa.String(256), nullable=False, index=True),
        sa.Column("raw_value", sa.Text(), nullable=True),
        sa.Column("normalized_value", sa.Text(), nullable=True),
        sa.Column("confidence", sa.Float(), nullable=True),
        sa.Column("method", sa.String(64), nullable=True),
        sa.Column("source_page", sa.Integer(), nullable=True),
        sa.Column("source_label", sa.String(512), nullable=True),
        sa.ForeignKeyConstraint(["record_id"], ["land_records.id"]),
    )

    op.create_table(
        "hitl_reviews",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("document_id", sa.String(64), nullable=False),
        sa.Column("validation_run_id", sa.String(64), nullable=True),
        sa.Column("status", sa.String(32), nullable=False, index=True),
        sa.Column("reviewer", sa.String(64), nullable=True),
        sa.Column("decision", sa.String(32), nullable=True),
        sa.Column("field_reviews", sa.Text(), nullable=True),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "audit_events",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("actor_id", sa.String(64), nullable=True, index=True),
        sa.Column("actor_role", sa.String(64), nullable=True),
        sa.Column("action", sa.String(128), nullable=False, index=True),
        sa.Column("entity_type", sa.String(64), nullable=True, index=True),
        sa.Column("entity_id", sa.String(128), nullable=True, index=True),
        sa.Column("prev_state", sa.String(64), nullable=True),
        sa.Column("new_state", sa.String(64), nullable=True),
        sa.Column("request_id", sa.String(64), nullable=True),
        sa.Column("ip_address", sa.String(64), nullable=True),
        sa.Column("meta", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), index=True),
    )

    op.create_table(
        "notifications",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("recipient_id", sa.String(64), nullable=False, index=True),
        sa.Column("type", sa.String(64), nullable=False),
        sa.Column("title", sa.String(256), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("severity", sa.String(16), nullable=False,
                  server_default="INFO"),
        sa.Column("reference_type", sa.String(64), nullable=True),
        sa.Column("reference_id", sa.String(128), nullable=True),
        sa.Column("read", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "land_record_parcel_links",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("parcel_id", sa.Integer(), nullable=True, index=True),
        sa.Column("parcel_code", sa.String(50), nullable=True, index=True),
        sa.Column("project_id", sa.Integer(), nullable=True),
        sa.Column("match_method", sa.String(32), nullable=False,
                  server_default="MANUAL"),
        sa.Column("confidence", sa.Float(), nullable=True),
        sa.Column("created_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "revoked_tokens",
        sa.Column("jti", sa.String(64), primary_key=True),
        sa.Column("user_id", sa.String(64), nullable=True, index=True),
        sa.Column("token_type", sa.String(16), nullable=False,
                  server_default="access"),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    # ---- PostGIS table: land_parcels -------------------------------------
    op.execute(
        """
        CREATE TABLE land_parcels (
            id SERIAL PRIMARY KEY,
            parcel_code VARCHAR(50) UNIQUE NOT NULL,
            khasra_no VARCHAR(50) NOT NULL,
            khata_no VARCHAR(50),
            owner_name VARCHAR(150) NOT NULL,
            area DOUBLE PRECISION NOT NULL,
            village VARCHAR(100) NOT NULL,
            tehsil VARCHAR(100) NOT NULL,
            district VARCHAR(100) NOT NULL,
            project_id INTEGER,
            land_classification VARCHAR(100),
            acquisition_status VARCHAR(50) NOT NULL DEFAULT 'Not Notified',
            verification_status VARCHAR(50) NOT NULL DEFAULT 'Pending',
            geometry GEOMETRY(MULTIPOLYGON, 4326) NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            CONSTRAINT land_parcels_geometry_valid CHECK (ST_IsValid(geometry))
        )
        """
    )
    op.create_index("ix_land_parcels_khasra_no", "land_parcels", ["khasra_no"])
    op.create_index("ix_land_parcels_parcel_code", "land_parcels", ["parcel_code"])
    op.create_index("ix_land_parcels_district", "land_parcels", ["district"])
    op.create_index("idx_land_parcels_geometry", "land_parcels",
                    ["geometry"], postgresql_using="gist")

    # ---- acquisition tables ----------------------------------------------
    op.create_table(
        "acquisition_projects",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("name", sa.String(512), nullable=False),
        sa.Column("project_code", sa.String(64), nullable=False, index=True),
        sa.Column("state", sa.String(128), nullable=True),
        sa.Column("district", sa.String(128), nullable=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="DRAFT", index=True),
        sa.Column("created_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "acquisition_cases",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("project_id", sa.String(64), nullable=False, index=True),
        sa.Column("record_id", sa.String(64), nullable=True, index=True),
        sa.Column("parcel_id", sa.String(128), nullable=True, index=True),
        sa.Column("owner_id", sa.String(64), nullable=True, index=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="DRAFT", index=True),
        sa.Column("created_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    op.create_table(
        "compensations",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("case_id", sa.String(64), nullable=False, index=True),
        sa.Column("amount", sa.Float(), nullable=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="DRAFT", index=True),
        sa.Column("decided_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "rnr_packages",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("case_id", sa.String(64), nullable=False, index=True),
        sa.Column("details", sa.Text(), nullable=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="DRAFT", index=True),
        sa.Column("decided_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "acquisition_notices",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("case_id", sa.String(64), nullable=False, index=True),
        sa.Column("notice_type", sa.String(64), nullable=False,
                  server_default="SECTION_11"),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="DRAFT", index=True),
        sa.Column("issued_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "objections",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("case_id", sa.String(64), nullable=False, index=True),
        sa.Column("raised_by", sa.String(64), nullable=True),
        sa.Column("grounds", sa.Text(), nullable=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="OPEN", index=True),
        sa.Column("resolved_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "possessions",
        sa.Column("id", sa.String(64), primary_key=True),
        sa.Column("case_id", sa.String(64), nullable=False, index=True),
        sa.Column("status", sa.String(32), nullable=False,
                  server_default="PENDING", index=True),
        sa.Column("approved_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )

    op.create_table(
        "record_freezes",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("record_id", sa.String(64), nullable=False, index=True),
        sa.Column("frozen", sa.String(8), nullable=False,
                  server_default="YES"),
        sa.Column("reason", sa.Text(), nullable=True),
        sa.Column("acted_by", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True),
                  server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table("record_freezes")
    op.drop_table("possessions")
    op.drop_table("objections")
    op.drop_table("acquisition_notices")
    op.drop_table("rnr_packages")
    op.drop_table("compensations")
    op.drop_table("acquisition_cases")
    op.drop_table("acquisition_projects")
    op.drop_index("idx_land_parcels_geometry", table_name="land_parcels")
    op.drop_table("land_parcels")
    op.drop_table("revoked_tokens")
    op.drop_table("land_record_parcel_links")
    op.drop_table("notifications")
    op.drop_table("audit_events")
    op.drop_table("hitl_reviews")
    op.drop_table("extracted_fields")
    op.drop_table("pipeline_phase_executions")
    op.drop_table("digitization_jobs")
    op.drop_table("projects")
    op.drop_table("land_records")
    op.drop_table("documents")
    op.drop_table("users")
    op.execute("DROP EXTENSION IF EXISTS postgis CASCADE")
