from typing import Annotated

from fastapi import APIRouter, Depends, Response
from fastapi.responses import JSONResponse
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from catalog_api.auth_dependencies import require_admin, require_allowed_origin
from catalog_api.db import get_db
from catalog_api.errors import error_body
from catalog_api.models import Tag
from catalog_api.schemas import AdminTagRead, TagCreate, TagUpdate

admin_tags_router = APIRouter(
    prefix="/admin/tags",
    tags=["tags"],
    dependencies=[Depends(require_admin)],
)


def find_tag_id_by_normalized_text(
    db: Session, text: str, exclude_id: int | None = None
) -> int | None:
    stmt = select(Tag.id).where(func.lower(func.btrim(Tag.text)) == text.strip().lower())
    if exclude_id is not None:
        stmt = stmt.where(Tag.id != exclude_id)
    return db.scalar(stmt)


@admin_tags_router.get("/check")
def check_tag(name: str, db: Annotated[Session, Depends(get_db)]) -> Response:
    name = name.strip()
    if not name:
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                {"name": "Название тега не может быть пустым."},
            ),
        )

    if find_tag_id_by_normalized_text(db, name) is not None:
        return JSONResponse(
            status_code=409,
            content=error_body("tag_text_conflict", "Тег с таким названием уже существует."),
        )

    return Response(status_code=204)


@admin_tags_router.get("/{tag_id}", response_model=AdminTagRead)
def get_tag_by_id(
    tag_id: int, db: Annotated[Session, Depends(get_db)]
) -> AdminTagRead | JSONResponse:
    tag = db.get(Tag, tag_id)
    if tag is None:
        return JSONResponse(status_code=404, content=error_body("tag_not_found", "Тег не найден."))

    return AdminTagRead(id=tag.id, text=tag.text, telegram_channel_id=tag.telegram_channel_id)


@admin_tags_router.delete(
    "/{tag_id}",
    status_code=204,
    dependencies=[Depends(require_allowed_origin)],
)
def delete_tag(
    tag_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> Response | JSONResponse:
    tag = db.get(Tag, tag_id)
    if tag is None:
        return JSONResponse(status_code=404, content=error_body("tag_not_found", "Тег не найден."))

    with db.begin():
        db.delete(tag)

    return Response(status_code=204)


@admin_tags_router.post(
    "",
    response_model=AdminTagRead,
    status_code=201,
    dependencies=[Depends(require_allowed_origin)],
)
def create_tag(
    body: TagCreate,
    db: Annotated[Session, Depends(get_db)],
) -> AdminTagRead | JSONResponse:
    if find_tag_id_by_normalized_text(db, body.text) is not None:
        return JSONResponse(
            status_code=409,
            content=error_body("tag_text_conflict", "Тег с таким названием уже существует."),
        )

    tag = Tag(text=body.text, telegram_channel_id=body.telegram_channel_id)
    with db.begin():
        db.add(tag)
        db.flush()
        tag_id = tag.id

    return AdminTagRead(id=tag_id, text=body.text, telegram_channel_id=body.telegram_channel_id)


@admin_tags_router.put(
    "/{tag_id}",
    response_model=AdminTagRead,
    dependencies=[Depends(require_allowed_origin)],
)
def update_tag(
    tag_id: int,
    body: TagUpdate,
    db: Annotated[Session, Depends(get_db)],
) -> AdminTagRead | JSONResponse:
    tag = db.get(Tag, tag_id)
    if tag is None:
        return JSONResponse(status_code=404, content=error_body("tag_not_found", "Тег не найден."))

    if find_tag_id_by_normalized_text(db, body.text, exclude_id=tag_id) is not None:
        return JSONResponse(
            status_code=409,
            content=error_body("tag_text_conflict", "Тег с таким названием уже существует."),
        )

    with db.begin():
        tag.text = body.text
        tag.telegram_channel_id = body.telegram_channel_id

    return AdminTagRead(id=tag_id, text=body.text, telegram_channel_id=body.telegram_channel_id)
