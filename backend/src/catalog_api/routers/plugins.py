from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Query, Response, UploadFile
from fastapi.responses import JSONResponse
from pydantic import Field
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, selectinload

from catalog_api.auth_dependencies import require_admin, require_allowed_origin
from catalog_api.db import get_db
from catalog_api.errors import error_body
from catalog_api.helpers import (
    delete_image_files,
    load_plugin,
    resolve_tags,
    save_new_images,
    to_plugin_read,
)
from catalog_api.models import Plugin, PluginImage, Tag
from catalog_api.schemas import PluginListRead, PluginRead
from catalog_api.validation import MAX_IMAGES_PER_PLUGIN, image_error, parse_payload

plugins_router = APIRouter(prefix="/plugins", tags=["plugins"])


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
    db: Annotated[Session, Depends(get_db)],
    payload: str = Form(...),
    files: list[UploadFile] = File(default=[]),
) -> PluginRead | JSONResponse:
    body = parse_payload(payload)
    if isinstance(body, JSONResponse):
        return body

    tags = resolve_tags(db, body.tag_ids)
    if isinstance(tags, JSONResponse):
        return tags

    if len(body.images) > MAX_IMAGES_PER_PLUGIN:
        return image_error("В галерее не может быть больше 10 изображений.")
    if any(ref.id is not None for ref in body.images):
        return image_error("При создании можно добавлять только новые файлы.")

    keys = save_new_images(files, body.images)
    if isinstance(keys, JSONResponse):
        return keys

    plugin = Plugin(
        name=body.name,
        description=body.description,
        external_url=body.external_url,
        price=body.price,
        tags=tags,
        images=[
            PluginImage(storage_key=key, position=position) for position, key in enumerate(keys)
        ],
    )
    db.add(plugin)
    db.flush()
    plugin_id = plugin.id
    db.commit()

    created = load_plugin(db, plugin_id)
    if created is None:
        return JSONResponse(
            status_code=500, content=error_body("internal_error", "Внутренняя ошибка сервера.")
        )
    return to_plugin_read(created)


@plugins_router.put(
    "/{plugin_id}",
    response_model=PluginRead,
    dependencies=[Depends(require_admin), Depends(require_allowed_origin)],
)
def update_plugin(
    plugin_id: int,
    db: Annotated[Session, Depends(get_db)],
    payload: str = Form(...),
    files: list[UploadFile] = File(default=[]),
) -> PluginRead | JSONResponse:
    plugin = load_plugin(db, plugin_id)
    if plugin is None:
        return JSONResponse(
            status_code=404, content=error_body("plugin_not_found", "Плагин не найден.")
        )

    body = parse_payload(payload)
    if isinstance(body, JSONResponse):
        return body

    tags = resolve_tags(db, body.tag_ids)
    if isinstance(tags, JSONResponse):
        return tags

    if len(body.images) > MAX_IMAGES_PER_PLUGIN:
        return image_error("В галерее не может быть больше 10 изображений.")

    existing_by_id = {img.id: img for img in plugin.images}
    kept_ids = [ref.id for ref in body.images if ref.id is not None]
    if len(kept_ids) != len(set(kept_ids)):
        return image_error("Одно и то же изображение указано несколько раз.")
    if not set(kept_ids).issubset(existing_by_id):
        return image_error("Указано изображение, не принадлежащее этому плагину.")

    new_refs = [ref for ref in body.images if ref.file_index is not None]
    keys = save_new_images(files, new_refs)
    if isinstance(keys, JSONResponse):
        return keys

    removed_images = [img for img in plugin.images if img.id not in set(kept_ids)]
    removed_keys = [img.storage_key for img in removed_images]

    for offset, img in enumerate(plugin.images):
        img.position = 10_000 + offset
    db.flush()

    new_keys = iter(keys)
    final_images: list[PluginImage] = []
    for position, ref in enumerate(body.images):
        if ref.id is not None:
            img = existing_by_id[ref.id]
            img.position = position
            final_images.append(img)
        else:
            final_images.append(PluginImage(storage_key=next(new_keys), position=position))

    plugin.name = body.name
    plugin.description = body.description
    plugin.external_url = body.external_url
    plugin.price = body.price
    plugin.tags = tags
    plugin.images = final_images
    db.commit()

    delete_image_files(removed_keys)

    updated = load_plugin(db, plugin_id)
    if updated is None:
        return JSONResponse(
            status_code=500, content=error_body("internal_error", "Внутренняя ошибка сервера.")
        )
    return to_plugin_read(updated)


@plugins_router.delete(
    "/{plugin_id}",
    status_code=204,
    dependencies=[Depends(require_admin), Depends(require_allowed_origin)],
)
def delete_plugin(
    plugin_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> Response:
    plugin = load_plugin(db, plugin_id)
    if plugin is None:
        return JSONResponse(
            status_code=404, content=error_body("plugin_not_found", "Плагин не найден.")
        )

    storage_keys = [img.storage_key for img in plugin.images]

    db.delete(plugin)
    db.commit()

    delete_image_files(storage_keys)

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
