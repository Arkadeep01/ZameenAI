"""Migration 0004 — relax record_assignments constraints and add project_id.

The record_assignments table carried FKs to land_records.id and users.id.
This blocks authorization seeding (``seed_assignment`` / ``assign_record``)
for records or principals not yet present in those tables — a legitimate
pattern when pre-assigning work before a record is fully created, or when
dev seed identities exist only in memory.

Changes:
- Drop both FK constraints on record_assignments
- Make record_id and user_id nullable
- Add project_id column so per-record project scope is persisted and
  visible to ScopeService.filter_records / check
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = "0004"
down_revision = "0003"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.drop_constraint(
        "record_assignments_record_id_fkey", "record_assignments", type_="foreignkey")
    op.drop_constraint(
        "record_assignments_user_id_fkey", "record_assignments", type_="foreignkey")
    op.alter_column("record_assignments", "record_id",
                    existing_type=sa.String(64), nullable=True)
    op.alter_column("record_assignments", "user_id",
                    existing_type=sa.String(64), nullable=True)
    op.add_column("record_assignments",
                  sa.Column("project_id", sa.String(64), nullable=True,
                            index=True))


def downgrade() -> None:
    op.drop_column("record_assignments", "project_id")
    op.alter_column("record_assignments", "user_id",
                    existing_type=sa.String(64), nullable=False)
    op.alter_column("record_assignments", "record_id",
                    existing_type=sa.String(64), nullable=False)
    op.create_foreign_key(
        "record_assignments_user_id_fkey", "record_assignments", "users",
        ["user_id"], ["id"], ondelete="CASCADE")
    op.create_foreign_key(
        "record_assignments_record_id_fkey", "record_assignments", "land_records",
        ["record_id"], ["id"], ondelete="CASCADE")
