from secrets import token_urlsafe
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Request, Response
from fastapi.responses import JSONResponse
from pydantic import BaseModel, SecretStr
from sqlalchemy import select
from sqlalchemy.orm import Session

from catalog_api.auth_dependencies import get_current_user, require_allowed_origin
from catalog_api.auth_sessions import (
    SESSION_COOKIE_NAME,
    SESSION_COOKIE_PATH,
    create_auth_session,
    revoke_auth_session,
)
from catalog_api.db import get_db
from catalog_api.errors import error_body
from catalog_api.models import User
from catalog_api.passwords import hash_password, verify_password
from catalog_api.settings import Settings, get_settings

auth_router = APIRouter(prefix="/auth", tags=["auth"])

DUMMY_PASSWORD_HASH = hash_password(token_urlsafe(32))


class LoginRequest(BaseModel):
    username: str
    password: SecretStr


class SessionRead(BaseModel):
    role: Literal["guest", "admin"]


@auth_router.post(
    "/login", response_model=SessionRead, dependencies=[Depends(require_allowed_origin)]
)
def login(
    body: LoginRequest,
    response: Response,
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> SessionRead | JSONResponse:

    with db.begin():
        user: User | None = db.scalars(
            select(User).where(User.username == body.username.strip())
        ).one_or_none()
        stored_hash = user.password_hash if user is not None else DUMMY_PASSWORD_HASH
        password_ok = verify_password(body.password.get_secret_value(), stored_hash)

        if user is None or not password_ok:
            return JSONResponse(
                status_code=401,
                content=error_body("invalid_credentials", "Неверный логин или пароль."),
            )

        token = create_auth_session(
            db,
            user_id=user.id,
            ttl_seconds=settings.session_ttl_seconds,
        )

    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=token,
        max_age=settings.session_ttl_seconds,
        path=SESSION_COOKIE_PATH,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
    )
    response.headers["Cache-Control"] = "private, no-store"
    return SessionRead(role="admin")


@auth_router.get("/session")
def read_session(
    response: Response,
    user: Annotated[User | None, Depends(get_current_user)],
) -> SessionRead:
    response.headers["Cache-Control"] = "private, no-store"
    if user is not None and user.role == "admin":
        return SessionRead(role="admin")
    return SessionRead(role="guest")


@auth_router.post(
    "/logout",
    status_code=204,
    dependencies=[Depends(require_allowed_origin)],
)
def logout(
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> Response:
    token = request.cookies.get(SESSION_COOKIE_NAME)
    if token:
        with db.begin():
            revoke_auth_session(db, token)

    response = Response(status_code=204)
    response.delete_cookie(
        key=SESSION_COOKIE_NAME,
        path=SESSION_COOKIE_PATH,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
    )
    response.headers["Cache-Control"] = "private, no-store"
    return response
