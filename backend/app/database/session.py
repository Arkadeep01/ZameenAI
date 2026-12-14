"""Domain session factory — PostgreSQL only (DATABASE_URL mandatory).

Serves the domain tables (documents/jobs/phases/records/audit/notifications,
parcels, projects, acquisition, access scopes). The SQLite fallback is
removed: the target database is PostgreSQL + PostGIS and the schema is owned
by Alembic (see backend/alembic). ``init_domain_db`` is intentionally a
no-op at runtime; migrations create the schema.
"""
from __future__ import annotations

import os
from typing import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.database.connection import DATABASE_URL

_engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    connect_args={"options": "-c search_path=public,extensions", "connect_timeout": 5},
)
_SessionFactory = sessionmaker(autocommit=False, autoflush=False, bind=_engine)


def get_engine():
    return _engine


def domain_database_url() -> str:
    return DATABASE_URL


def is_postgres() -> bool:
    return True


def get_domain_db() -> Iterator[Session]:
    db = _SessionFactory()
    try:
        yield db
    finally:
        db.close()


def init_domain_db() -> None:
    """Schema is owned by Alembic; nothing to create at runtime.

    Kept as a compat hook so existing callers (main.py) keep working. Tables
    must be provisioned via ``alembic upgrade head`` before the app serves
    traffic. Development seed identities are mirrored into the users table so
    foreign-key-backed scope rows stay satisfiable; production is untouched.
    """
    from app.database.dev_identity import sync_dev_users
    sync_dev_users()
