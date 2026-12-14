# ZameenAI Database Changes

## Summary

The prototype database is PostgreSQL + PostGIS. Alembic owns schema creation;
runtime startup does not call `create_all`.

## Migrations

- `backend/alembic/versions/0001_baseline_schema.py`: baseline PostgreSQL/PostGIS
  schema and `postgis` extension.
- `backend/alembic/versions/0002_database_corrections.py`: canonical record
  fields, extracted-field provenance and corrections, parcel fields and GIST
  support, persisted access scopes, acquisition foreign keys, new acquisition
  tables, and append-only audit trigger.

## Final Table Additions

Existing domain tables are retained. Added or expanded:

- `documents`
- `land_records`
- `extracted_fields`
- `field_corrections`
- `land_parcels`
- `land_record_parcel_links`
- `project_members`
- `record_assignments`
- `field_assignments`
- `record_owners`
- `case_queries`
- `fund_deposits`
- `objection_hearings`
- `award_components`

## Changed Routes

- `POST /api/upload`: creates a `documents` row and returns `document_id`.
- `GET /api/documents/{document_id}/download`: streams the scoped stored file.
- `POST /api/gis/links/records/{record_id}/auto`: identifier and spatial
  parcel matching.

Existing digitization, canonical-record, workflow, acquisition, and GIS
routes retain their prior response shapes.

## Configuration

Set `DATABASE_URL` to a PostgreSQL URL. The Docker Compose service publishes
PostgreSQL/PostGIS on host port `5434` and uses the named volume
`zameenai_postgres_data`.

## Migration 0005 (assignment referential integrity)

- `backend/alembic/versions/0005_assignment_referential_integrity.py`: restores
  referential integrity dropped by `0004` after reconciling legacy rows.
- Adds `record_project_scopes` (record-to-project binding) and
  `record_assignments_archive` (reason-coded preservation of non-reconcilable
  rows); archives rows with NULL/missing record or user references, then sets
  `record_assignments.record_id`/`user_id` NOT NULL with `ON DELETE RESTRICT`
  foreign keys and a partial unique index for active assignments.
- Applied and verified on the application database (`0005`, 6 active
  assignments preserved, 11 legacy rows archived) and on a disposable database
  through upgrade -> downgrade -> upgrade plus a clean `0001 -> 0005` run.

## Not Completed

Hindi OCR remains unexercised because no Hindi sample document exists in the
repository. Acquisition state transitions are now role-correct over HTTP; the
pre-existing RBAC wiring gap was fixed in the route layer without changing
`permissions.py`.

## Verification Results

Final V8 session evidence (PostgreSQL 16.4 + PostGIS 3.4, Docker):

- `alembic upgrade head`: passed on application and disposable databases.
- `alembic downgrade 0004` then `upgrade head`: passed with data preserved.
- Clean database `0001 -> 0005`: passed with both FKs, NOT NULL and the partial
  unique index present.
- `SELECT postgis_version()`: passed (`3.4` in the live dev container).
- Bounding-box `EXPLAIN`: used `idx_land_parcels_geometry`.
- Demo seed: 10 valid demo parcels created.
- Final backend regression suite: 728 passed, 50 skipped, 0 failed.
- Targeted authorization/scope suite: 50 passed.
- Real OCR run: Tesseract SUCCESS, 47 words, 43 persisted fields, HITL routing.
- Acquisition HTTP E2E: project and case reached `COMPLETED`; possession before
  compensation approval returned 409.
