from typing import Annotated
from urllib.parse import quote

from fastapi import APIRouter, Depends, Query
from fastapi.responses import JSONResponse
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, selectinload

from catalog_api.db import get_db
from catalog_api.models import Plugin, Tag
from catalog_api.schemas import ImageRead, PluginListRead, PluginRead, TagRead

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


@plugins_router.get("/{plugin_id}", response_model=PluginRead)
def get_plugin(
    plugin_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> PluginRead | JSONResponse:
    stmt = (
        select(Plugin)
        .where(Plugin.id == plugin_id)
        .options(selectinload(Plugin.tags), selectinload(Plugin.images))
    )
    plugin = db.scalars(stmt).one_or_none()

    if plugin is None:
        return JSONResponse(
            status_code=404,
            content={
                "error": {
                    "code": "plugin_not_found",
                    "message": "Плагин не найден.",
                    "fields": {},
                }
            },
        )

    return to_plugin_read(plugin)


@plugins_router.get("")
def list_plugins(
    db: Annotated[Session, Depends(get_db)],
    q: str = "",
    tag_id: Annotated[int | None, Query(ge=1)] = None,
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

    if tag_id is not None:
        filters.append(Plugin.tags.any(Tag.id == tag_id))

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
