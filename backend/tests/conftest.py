"""
Pytest fixtures for ZameenAI tests
"""

import os
import pytest
import sys
from pathlib import Path

os.environ.setdefault("ZAMEENAI_PHASE07_DISABLE_INDICBART", "1")
# DEBUG now defaults to False (fail closed) so a real deployment cannot silently
# boot with the dev identity store. Tests run the seeded dev identities, so
# they opt in explicitly rather than relying on the permissive default.
os.environ.setdefault("DEBUG", "true")
# Dev seed identities have no hardcoded password (see app/core/security.py).
# Tests supply a throwaway credential through the environment instead.
os.environ.setdefault("DEV_USERS_PASSWORD", "test-only-dev-credential")
# A development key is generated when DEBUG is on, but pin one so tokens
# survive reloads and the suite is independent of the developer .env file.
os.environ.setdefault("SECRET_KEY", "test-only-secret-key-not-used-in-production-000")
# Keep the suite deterministic regardless of the developer machine's .env:
# without this, LLM_PROVIDER=ollama from .env would make tests hit the real
# local Ollama server. Tests that need a provider set it explicitly via
# monkeypatch/patch.dict. An explicitly exported LLM_PROVIDER is respected.
os.environ.setdefault("LLM_PROVIDER", "mistral")

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.ocr.flask_api_reference import app as flask_app


@pytest.fixture
def client():
    """Create a test client for the Flask app."""
    flask_app.config["TESTING"] = True
    with flask_app.test_client() as client:
        yield client


@pytest.fixture
def requires_db():
    """Skip database-dependent tests when PostgreSQL is unreachable.

    Ensures tests fail fast instead of hanging for minutes on a dead
    database connection. Use this fixture in any test that touches the
    live PostgreSQL/PostGIS database.
    """
    import time

    from app.database.connection import _get_session_factory, DATABASE_URL

    host = DATABASE_URL.rsplit("@", 1)[-1] if "@" in DATABASE_URL else DATABASE_URL
    deadline = time.time() + 5
    last_error = None
    while time.time() < deadline:
        try:
            SessionFactory = _get_session_factory()
            with SessionFactory() as db:
                db.execute("SELECT 1")
            return
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            time.sleep(0.5)
    pytest.skip(f"PostgreSQL not reachable ({host}): {last_error}")
