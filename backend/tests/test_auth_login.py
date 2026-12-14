"""Authentication tests for the seven demo identities.

Dev seed password is supplied by tests/conftest.py (DEV_USERS_PASSWORD) and is
never hardcoded in source. These tests run the real login endpoint against the
in-process FastAPI app. Login rate limiting is disabled for these tests because
they exercise many valid credentials in quick succession; the limiter itself is
covered by tests/test_rbac_security.py.
"""
from fastapi.testclient import TestClient

import os

from app.core import token_store as _ts
from app.database.session import init_domain_db
from app.main import app

# Canonical demo username -> expected backend role (app.core.roles).
DEMO_USERS = {
    "admin": "system_admin",
    "pia": "pia",
    "field": "field_officer",
    "validator": "desk_validator",
    "approver": "approver",
    "executive": "executive",
    "citizen": "citizen",
}

DEV_PASSWORD = os.environ.get("DEV_USERS_PASSWORD", "")

init_domain_db()
client = TestClient(app, raise_server_exceptions=False)


def _login(username, password):
    return client.post("/api/auth/login", json={"username": username, "password": password})


def test_all_demo_users_login_with_correct_role(disable_login_rate_limit):
    for username, expected_role in DEMO_USERS.items():
        r = _login(username, DEV_PASSWORD)
        assert r.status_code == 200, f"{username}: {r.text}"
        body = r.json()
        assert body["access_token"], f"{username}: no access token issued"
        me = client.get("/api/auth/me",
                        headers={"Authorization": f"Bearer {body['access_token']}"})
        assert me.status_code == 200, f"{username} /me: {me.text}"
        assert me.json()["role"] == expected_role, (
            f"{username}: expected role {expected_role}, got {me.json()['role']}")


def test_invalid_password_returns_401(disable_login_rate_limit):
    for username in DEMO_USERS:
        r = _login(username, "wrong-password")
        assert r.status_code == 401, f"{username}: expected 401, got {r.status_code}"


def test_unknown_username_returns_401(disable_login_rate_limit):
    r = _login("no-such-user", DEV_PASSWORD)
    assert r.status_code == 401, f"expected 401, got {r.status_code}: {r.text}"


def test_missing_credentials_return_422():
    # Pydantic validation runs before the route handler (and rate limiter), so
    # these return 422 regardless of rate limiting.
    r = client.post("/api/auth/login", json={"username": "admin"})
    assert r.status_code == 422, f"expected 422, got {r.status_code}"
    r = client.post("/api/auth/login", json={"password": DEV_PASSWORD})
    assert r.status_code == 422, f"expected 422, got {r.status_code}"


def test_login_issues_both_tokens(disable_login_rate_limit):
    r = _login("pia", DEV_PASSWORD)
    assert r.status_code == 200
    body = r.json()
    assert body["access_token"]
    assert body["refresh_token"]
    assert body["token_type"] == "bearer"


# ---------------------------------------------------------------------------
# Fixtures
# ---------------------------------------------------------------------------

import pytest  # noqa: E402


@pytest.fixture(autouse=True)
def disable_login_rate_limit(monkeypatch):
    """Bypass the shared in-memory login rate limiter for this test module.

    Patching the attribute (not just the limit) avoids polluting
    ``token_store._rate_buckets``, which other test modules rely on.
    """
    monkeypatch.setattr(_ts, "rate_limit_ok", lambda key, *, limit, window_seconds: True)
