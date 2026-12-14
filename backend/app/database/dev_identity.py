"""Development-only synchronization of in-memory seed identities to PostgreSQL.

The development identity store (``DEV_USERS``) is authoritative for login in
DEBUG mode, but scope tables carry foreign keys to ``users.id``. Mirroring the
seed identities into the persistent users table keeps those FKs satisfiable
without changing authentication behaviour in production (this function is a
no-op unless the development identity store is enabled).
"""
from __future__ import annotations

import logging

logger = logging.getLogger("zameenai.dev_identity")


def sync_dev_users() -> int:
    from app.core.security import DEV_USERS, dev_users_enabled

    if not dev_users_enabled():
        return 0
    from app.database.models.user import User
    from app.database.session import _SessionFactory

    db = _SessionFactory()
    created = 0
    try:
        for record in DEV_USERS.values():
            if db.get(User, record["id"]) is None:
                db.add(User(id=record["id"], username=record["username"],
                            password_hash=record["password_hash"],
                            role=record["role"], is_active=True))
                created += 1
        if created:
            db.commit()
            logger.info("synchronized development identities", extra={"created": created})
    finally:
        db.close()
    return created
