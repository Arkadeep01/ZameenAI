# ZameenAI DB Remediation Loop - State (V7 session, 2026-12-14)

Session: V4 controlled loop. Backend under test: uvicorn 127.0.0.1:8010 (PID 25740/32264/30680, all stopped).
Disposable DB: `zameenai_test_20261214` in container `zameenai-postgis` (migrations 0001-0004 applied, dev identities synced).
Application DB: `zameenai` (0004; untouched by destructive tests).
Report: docs/database_fix_report.md (V7 current evidence; V4-V6 preserved as historical).

| Check | Description | Status | Attempts | Evidence reference | Dependency | Last updated |
|---|---|---|---:|---|---|---|
| C0 | Environment | PASS | 1 | report V7-C0 | | 2026-12-14 |
| C1 | Baseline regression suite | PASS | 1 | report V8-C1 (final 728 passed/50 skipped/0 failed) | C0 | 2026-12-14 |
| C2 | Assignment scope | FIXED | 2 | report V7-C2 (50 targeted tests pass; real HTTP 404) | C0 | 2026-12-14 |
| C3 | Real restart persistence | FIXED | 1 | report V7-C3 (uvicorn restart; 200/404/404) | C2 | 2026-12-14 |
| C4 | Spatial matching | FIXED | 1 | report V7-C4 (pos/neg/repeat + GIST EXPLAIN) | C0 | 2026-12-14 |
| C5 | Job failure persistence | FIXED | 1 | report V7-C5 (JOB-F2B8699412FF error_code/message persisted; orphans explained) | C0 | 2026-12-14 |
| C6 | Real OCR quality | PASS | 1 | report V8-C6 (real tesseract run JOB-4DDBC806E3FB; 47 words; 43 fields; Hindi sample unavailable) | C0 | 2026-12-14 |
| C7 | Review correction history | PASS | 1 | report V7-C7 (2 corrections persisted) | C0 | 2026-12-14 |
| C8 | Referential integrity | PASS | 1 | report V8-C8 (0005 applied both DBs; 11 archived/6 active; FKs+NOT NULL+partial unique; 50 targeted tests) | C0 | 2026-12-14 |
| C9 | Database constraints | PASS | 1 | report V8-C9 (all constraints incl. assignment FKs and 409 contract) | C8 | 2026-12-14 |
| C10 | Acquisition workflow | PASS | 1 | report V8-C10 (project+case E2E to COMPLETED via HTTP; 409 gating; audited) | C0 | 2026-12-14 |
| C11 | Git hygiene and commit | PASS | 1 | report V8-C11 (4 commits; explicit pathspecs; sqlite untracked; no push) | C12 | 2026-12-14 |
| C12 | Final regression suite | PASS | 1 | report V8-C12 (728 passed/50 skipped post-C10) | C2-C10 | 2026-12-14 |

## Fixes made this session
- app/core/scopes.py: strict assignment policy for FIELD_OFFICER/DESK_VALIDATOR (no project fallback), only ASSIGNED rows active, structured logging, fail-closed on DB errors, seed_assignment gated to DEBUG and non-destructive runtime binding (bind_record_project).
- app/database/dev_identity.py + session.init_domain_db: DEBUG-only dev identity sync into users (satisfies FKs, no auth change).
- app/services/ownership_service.py: runtime binding no longer clears assignments.
- app/services/gis_service.py: spatial confidence = intersection/input area ratio.
- app/services/digitization_orchestrator.py: _fail always persists error_code/error_message.
- tests/test_acquisition_authz.py: fixtures align with strict assignment policy (assign validator/field explicitly).

## Next eligible check
V8 complete: C8/C9/C6/C10/C1/C12/C11 all PASS; final verdict NO MORE DB FIX REQUIRED.

Session is resumable from this file; disposable DB and synthetic rows (LR-C3-SYN-*, LR-C4-SYN-*, LR-C7-SYN-*) retained as evidence.
