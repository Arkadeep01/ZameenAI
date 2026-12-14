"""Database connection — PostgreSQL only, DATABASE_URL mandatory.

The SQLite fallback is removed. The engine is created lazily so that importing
the app never by itself requires a live database, but the first real use (and
the FastAPI startup event) verifies connectivity and fails fast with a clear
message when the URL is missing or the server is unreachable.
"""
from __future__ import annotations

import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL is not set. Provide a PostgreSQL connection string in the "
        "environment or .env file, e.g. "
        "postgresql+psycopg2://<user>:<password>@<host>:5432/zameenai")
if not DATABASE_URL.startswith("postgresql"):
    raise RuntimeError(
        f"DATABASE_URL must be a PostgreSQL URL, got: {DATABASE_URL[:60]}")

_engine = None
SessionLocal = None


def _get_session_factory():
    """Build the engine lazily; first real DB use validates connectivity."""
    global _engine, SessionLocal
    if SessionLocal is None:
        _engine = create_engine(
            DATABASE_URL,
            pool_pre_ping=True,
            connect_args={"options": "-c search_path=public,extensions", "connect_timeout": 5},
        )
        SessionLocal = sessionmaker(
            autocommit=False,
            autoflush=False,
            bind=_engine
        )
    return SessionLocal


def get_db():
    SessionFactory = _get_session_factory()
    db = SessionFactory()
    try:
        yield db
    finally:
        db.close()


def verify_connection() -> None:
    """Fail fast with a clear message if the database is unreachable.

    Called from the FastAPI startup event so a misconfigured/dead database
    prevents the app from booting instead of failing mid-request.
    """
    _get_session_factory()
    try:
        with _engine.connect() as conn:
            conn.execute(text("SELECT 1"))
    except Exception as exc:  # pragma: no cover - operational failure
        host = DATABASE_URL.rsplit("@", 1)[-1] if "@" in DATABASE_URL else DATABASE_URL
        raise RuntimeError(
            f"Database is unreachable ({host}): {exc}") from exc


def __getattr__(name: str):
    """Backward-compat for `from app.database.connection import engine`."""
    if name in ("engine", "SessionLocal"):
        _get_session_factory()
        return globals()["_engine" if name == "engine" else name]
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
