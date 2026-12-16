from typing import Annotated

from fastapi import Depends, Request
from sqlalchemy.orm import Session

from catalog_api.auth_sessions import SESSION_COOKIE_NAME, find_session_user
from catalog_api.db import get_db
from catalog_api.errors import AccessError
from catalog_api.models import User
from catalog_api.settings import Settings, get_settings


def get_current_user(
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> User | None:
    token = request.cookies.get(SESSION_COOKIE_NAME)
    if not token:
        return None

    return find_session_user(db, token)


def require_admin(user: Annotated[User | None, Depends(get_current_user)]) -> User:
    if user is None:
        raise AccessError(401, "auth_required", "Войдите как администратор.")

    if user.role != "admin":
        raise AccessError(403, "access_forbidden", "Недостаточно прав.")

    return user


def require_allowed_origin(
    request: Request,
    settings: Annotated[Settings, Depends(get_settings)],
) -> None:
    if request.headers.get("origin") != settings.allowed_origin:
        raise AccessError(403, "origin_forbidden", "Недопустимый источник запроса.")
