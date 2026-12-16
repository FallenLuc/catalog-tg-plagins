from typing import Annotated
from urllib.parse import quote

from fastapi import APIRouter, Depends, Query, Response
from fastapi.responses import JSONResponse
from pydantic import Field
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, selectinload

from catalog_api.auth_dependencies import require_admin, require_allowed_origin
from catalog_api.db import get_db
from catalog_api.errors import error_body
from catalog_api.models import Plugin, Tag
from catalog_api.schemas import ImageRead, PluginListRead, PluginRead, PluginWrite, TagRead

plugins_router = APIRouter(prefix="/plugins", tags=["plugins"])


def to_plugin_read(plugin: Plugin) -> PluginRead:
    return PluginRead(
        id=plugin.id,
        name=plugin.name,
        description=plugin.description,
        external_url=plugin.external_url,
        price=plugin.price,
        tags=[TagRead(id=tag.id, text=tag.text) for tag in plugin.tags],
        images=[
            ImageRead(id=image.id, url=f"/media/{quote(image.storage_key, safe='/')}")
            for image in plugin.images
        ],
    )


def load_plugin(db: Session, plugin_id: int) -> Plugin | None:
    stmt = (
        select(Plugin)
        .where(Plugin.id == plugin_id)
        .options(selectinload(Plugin.tags), selectinload(Plugin.images))
    )
    return db.scalars(stmt).one_or_none()


@plugins_router.get("/{plugin_id}", response_model=PluginRead)
def get_plugin(
    plugin_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> PluginRead | JSONResponse:
    plugin = load_plugin(db, plugin_id)

    if plugin is None:
        return JSONResponse(
            status_code=404, content=error_body("plugin_not_found", "Плагин не найден.")
        )

    return to_plugin_read(plugin)


@plugins_router.post(
    "",
    response_model=PluginRead,
    status_code=201,
    dependencies=[Depends(require_admin), Depends(require_allowed_origin)],
)
def create_plugin(
    body: PluginWrite,
    db: Annotated[Session, Depends(get_db)],
) -> PluginRead | JSONResponse:
    tags = db.scalars(select(Tag).where(Tag.id.in_(body.tag_ids))).all()

    if len(tags) != len(body.tag_ids):
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                {"tag_ids": "Один или несколько выбранных тегов не существуют."},
            ),
        )

    plugin = Plugin(
        name=body.name,
        description=body.description,
        external_url=body.external_url,
        price=body.price,
        tags=tags,
    )
    with db.begin():
        db.add(plugin)
        db.flush()
        plugin_id = plugin.id

    new_plugin = load_plugin(db, plugin_id)

    if new_plugin is None:
        return JSONResponse(
            status_code=500,
            content=error_body("internal_error", "Внутренняя ошибка сервера."),
        )

    return to_plugin_read(new_plugin)


@plugins_router.put(
    "/{plugin_id}",
    response_model=PluginRead,
    dependencies=[Depends(require_admin), Depends(require_allowed_origin)],
)
def update_plugin(
    plugin_id: int,
    body: PluginWrite,
    db: Annotated[Session, Depends(get_db)],
) -> PluginRead | JSONResponse:
    plugin = load_plugin(db, plugin_id)
    if plugin is None:
        return JSONResponse(
            status_code=404, content=error_body("plugin_not_found", "Плагин не найден.")
        )

    tags = db.scalars(select(Tag).where(Tag.id.in_(body.tag_ids))).all()
    if len(tags) != len(body.tag_ids):
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                {"tag_ids": "Один или несколько выбранных тегов не существуют."},
            ),
        )

    with db.begin():
        plugin.name = body.name
        plugin.description = body.description
        plugin.external_url = body.external_url
        plugin.price = body.price
        plugin.tags = tags

    new_plugin = load_plugin(db, plugin_id)

    if new_plugin is None:
        return JSONResponse(
            status_code=500,
            content=error_body("internal_error", "Внутренняя ошибка сервера."),
        )

    return to_plugin_read(new_plugin)


@plugins_router.delete(
    "/{plugin_id}",
    status_code=204,
    dependencies=[Depends(require_admin), Depends(require_allowed_origin)],
)
def delete_plugin(
    plugin_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> Response | JSONResponse:
    plugin = db.get(Plugin, plugin_id)
    if plugin is None:
        return JSONResponse(
            status_code=404, content=error_body("plugin_not_found", "Плагин не найден.")
        )

    with db.begin():
        db.delete(plugin)

    return Response(status_code=204)


@plugins_router.get("")
def list_plugins(
    db: Annotated[Session, Depends(get_db)],
    q: str = "",
    tag_ids: Annotated[list[Annotated[int, Field(ge=1)]] | None, Query()] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
) -> PluginListRead:
    filters = []

    search = q.strip()
    if search:
        filters.append(
            or_(
                Plugin.name.icontains(search, autoescape=True),
                Plugin.description.icontains(search, autoescape=True),
            )
        )

    if tag_ids:
        filters.append(Plugin.tags.any(Tag.id.in_(tag_ids)))

    count_stmt = select(func.count()).select_from(Plugin).where(*filters)
    total = db.execute(count_stmt).scalar_one()

    page_stmt = (
        select(Plugin)
        .where(*filters)
        .order_by(Plugin.name, Plugin.id)
        .limit(page_size)
        .offset((page - 1) * page_size)
        .options(selectinload(Plugin.tags), selectinload(Plugin.images))
    )
    plugins = db.scalars(page_stmt).all()

    return PluginListRead(
        items=[to_plugin_read(plugin) for plugin in plugins],
        page=page,
        page_size=page_size,
        total=total,
    )
