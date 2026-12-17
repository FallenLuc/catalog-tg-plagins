import uuid
from urllib.parse import quote

from fastapi import UploadFile
from fastapi.responses import JSONResponse
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from catalog_api.errors import error_body
from catalog_api.media import resolve_media_dir
from catalog_api.models import Plugin, Tag
from catalog_api.schemas import ImageRead, ImageRef, PluginRead, TagRead
from catalog_api.validation import (
    MAX_IMAGE_BYTES,
    check_files_used_once,
    detect_image_extension,
    image_error,
)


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


def resolve_tags(db: Session, tag_ids: list[int]) -> list[Tag] | JSONResponse:
    tags = db.scalars(select(Tag).where(Tag.id.in_(tag_ids))).all()
    if len(tags) != len(tag_ids):
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                {"tag_ids": "Один или несколько выбранных тегов не существуют."},
            ),
        )
    return list(tags)


def save_new_images(files: list[UploadFile], file_refs: list[ImageRef]) -> list[str] | JSONResponse:
    file_indexes: list[int] = []
    for ref in file_refs:
        if ref.file_index is None:
            return image_error("Каждое новое изображение должно ссылаться на загруженный файл.")
        file_indexes.append(ref.file_index)

    error = check_files_used_once(file_indexes, len(files))
    if error is not None:
        return image_error(error)

    media = resolve_media_dir()
    if media is None:
        return JSONResponse(
            status_code=500,
            content=error_body("internal_error", "Внутренняя ошибка сервера."),
        )

    keys: list[str] = []
    for file_index in file_indexes:
        data = files[file_index].file.read()

        if len(data) > MAX_IMAGE_BYTES:
            return JSONResponse(
                status_code=413,
                content=error_body("file_too_large", "Файл превышает лимит 5 МиБ."),
            )

        ext = detect_image_extension(data)
        if ext is None:
            return image_error("Файл не является изображением JPEG, PNG или WebP.")

        key = f"uploads/{uuid.uuid4().hex}{ext}"
        target = media / key
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        keys.append(key)

    return keys


def delete_image_files(storage_keys: list[str]) -> None:
    media = resolve_media_dir()
    if media is None:
        return
    for key in storage_keys:
        try:
            (media / key).unlink(missing_ok=True)
        except OSError:
            pass
