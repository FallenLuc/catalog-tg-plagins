from datetime import UTC, datetime, timedelta
from hashlib import sha256
from secrets import token_urlsafe

from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from catalog_api.models import AuthSession, User

SESSION_COOKIE_NAME = "catalog_session"
SESSION_COOKIE_PATH = "/api"


def hash_session_token(token: str) -> str:
    return sha256(token.encode("utf-8")).hexdigest()


def create_auth_session(db: Session, *, user_id: int, ttl_seconds: int) -> str:
    token = token_urlsafe(32)
    now = datetime.now(UTC)

    db.add(
        AuthSession(
            user_id=user_id,
            token_hash=hash_session_token(token),
            created_at=now,
            expires_at=now + timedelta(seconds=ttl_seconds),
        )
    )
    return token


def find_session_user(db: Session, token: str) -> User | None:
    stmt = (
        select(User)
        .join(AuthSession, AuthSession.user_id == User.id)
        .where(
            AuthSession.token_hash == hash_session_token(token),
            AuthSession.expires_at > datetime.now(UTC),
        )
    )
    return db.scalars(stmt).one_or_none()


def revoke_auth_session(db: Session, token: str) -> None:
    stmt = delete(AuthSession).where(AuthSession.token_hash == hash_session_token(token))
    db.execute(stmt)
