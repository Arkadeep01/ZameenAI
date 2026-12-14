"""Migration 0005 — restore record_assignments referential integrity.

Reconciliation strategy:
- record_project_scopes stores the record's project binding separately from
  user assignments, so a record can be scoped without a synthetic user row.
- record_assignments_archive preserves every legacy/synthetic row that cannot
  reference an existing parent (NULL references, missing land record, missing
  user identity, duplicate active assignment). Archived rows grant no access.
- Active assignments then get NOT NULL references and RESTRICT foreign keys so
  audit history is never silently cascade-deleted.
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa


revision = "0005"
down_revision = "0004"
branch_labels = None
depends_on = None


_INVALID = """
    a.record_id IS NULL
    OR a.user_id IS NULL
    OR a.record_id NOT IN (SELECT id FROM land_records)
    OR a.user_id NOT IN (SELECT id FROM users)
"""


def upgrade() -> None:
    op.execute("""
        CREATE TABLE IF NOT EXISTS record_project_scopes (
            record_id VARCHAR(64) PRIMARY KEY
                REFERENCES land_records(id) ON DELETE RESTRICT,
            project_id VARCHAR(64) NOT NULL DEFAULT '1',
            created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
    """)
    op.execute("""
        INSERT INTO record_project_scopes (record_id, project_id)
        SELECT DISTINCT ON (a.record_id)
               a.record_id, COALESCE(NULLIF(a.project_id, ''), '1')
        FROM record_assignments a
        WHERE a.record_id IS NOT NULL
          AND a.record_id IN (SELECT id FROM land_records)
        ORDER BY a.record_id, a.id
        ON CONFLICT (record_id) DO NOTHING
    """)
    op.execute("""
        CREATE TABLE IF NOT EXISTS record_assignments_archive (
            archive_id BIGSERIAL PRIMARY KEY,
            original_id INTEGER NOT NULL,
            record_id VARCHAR(64),
            user_id VARCHAR(64),
            assigned_by VARCHAR(64),
            status VARCHAR(32),
            due_date TIMESTAMPTZ,
            role VARCHAR(64),
            project_id VARCHAR(64),
            archived_at TIMESTAMPTZ NOT NULL DEFAULT now(),
            archive_reason TEXT NOT NULL
        )
    """)
    op.execute(f"""
        INSERT INTO record_assignments_archive
            (original_id, record_id, user_id, assigned_by, status, due_date,
             role, project_id, archive_reason)
        SELECT a.id, a.record_id, a.user_id, a.assigned_by, a.status, a.due_date,
               a.role, a.project_id,
               CASE
                 WHEN a.record_id IS NULL THEN 'NULL_RECORD_REFERENCE'
                 WHEN a.user_id IS NULL THEN 'PROJECT_BINDING_MARKER'
                 WHEN a.record_id NOT IN (SELECT id FROM land_records)
                     THEN 'MISSING_LAND_RECORD'
                 WHEN a.user_id NOT IN (SELECT id FROM users)
                     THEN 'MISSING_USER_IDENTITY'
                 ELSE 'INVALID_REFERENCE'
               END
        FROM record_assignments a
        WHERE {_INVALID}
    """)
    op.execute(f"""
        INSERT INTO record_assignments_archive
            (original_id, record_id, user_id, assigned_by, status, due_date,
             role, project_id, archive_reason)
        SELECT a.id, a.record_id, a.user_id, a.assigned_by, a.status, a.due_date,
               a.role, a.project_id, 'DUPLICATE_ACTIVE_ASSIGNMENT'
        FROM record_assignments a
        JOIN (
            SELECT record_id, user_id, MIN(id) AS keep_id
            FROM record_assignments
            WHERE status = 'ASSIGNED'
            GROUP BY record_id, user_id
            HAVING count(*) > 1
        ) d ON d.record_id = a.record_id AND d.user_id = a.user_id
        WHERE a.status = 'ASSIGNED' AND a.id <> d.keep_id
    """)
    op.execute(f"DELETE FROM record_assignments a WHERE {_INVALID}")
    op.execute("""
        DELETE FROM record_assignments a
        USING (
            SELECT record_id, user_id, MIN(id) AS keep_id
            FROM record_assignments
            WHERE status = 'ASSIGNED'
            GROUP BY record_id, user_id
            HAVING count(*) > 1
        ) d
        WHERE a.record_id = d.record_id AND a.user_id = d.user_id
          AND a.status = 'ASSIGNED' AND a.id <> d.keep_id
    """)
    op.alter_column("record_assignments", "record_id",
                    existing_type=sa.String(64), nullable=False)
    op.alter_column("record_assignments", "user_id",
                    existing_type=sa.String(64), nullable=False)
    op.create_foreign_key(
        "record_assignments_record_id_fkey", "record_assignments",
        "land_records", ["record_id"], ["id"], ondelete="RESTRICT")
    op.create_foreign_key(
        "record_assignments_user_id_fkey", "record_assignments",
        "users", ["user_id"], ["id"], ondelete="RESTRICT")
    op.execute("""
        CREATE UNIQUE INDEX IF NOT EXISTS uq_record_assignments_active_user
        ON record_assignments (record_id, user_id)
        WHERE status = 'ASSIGNED'
    """)


def downgrade() -> None:
    op.execute("DROP INDEX IF EXISTS uq_record_assignments_active_user")
    op.drop_constraint(
        "record_assignments_record_id_fkey", "record_assignments", type_="foreignkey")
    op.drop_constraint(
        "record_assignments_user_id_fkey", "record_assignments", type_="foreignkey")
    op.alter_column("record_assignments", "record_id",
                    existing_type=sa.String(64), nullable=True)
    op.alter_column("record_assignments", "user_id",
                    existing_type=sa.String(64), nullable=True)
    # Reconciliation tables and archived rows are retained deliberately so a
    # downgrade never destroys recovery evidence.
