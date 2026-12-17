import io
import json

from fastapi.responses import JSONResponse
from PIL import Image
from pydantic import ValidationError

from catalog_api.errors import error_body, validation_fields
from catalog_api.schemas import PluginWrite

ALLOWED_IMAGE_FORMATS = {"JPEG": ".jpg", "PNG": ".png", "WEBP": ".webp"}
MAX_IMAGE_BYTES = 5 * 1024 * 1024  # 5 МиБ
MAX_IMAGES_PER_PLUGIN = 10


def parse_payload(payload: str) -> PluginWrite | JSONResponse:
    try:
        data = json.loads(payload)
    except json.JSONDecodeError:
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                {"payload": "Поле payload должно быть валидным JSON."},
            ),
        )

    try:
        return PluginWrite.model_validate(data)
    except ValidationError as exc:
        return JSONResponse(
            status_code=422,
            content=error_body(
                "validation_error",
                "Некорректные данные запроса.",
                validation_fields(exc.errors()),
            ),
        )


def image_error(message: str) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content=error_body("validation_error", "Некорректные данные запроса.", {"files": message}),
    )


def detect_image_extension(data: bytes) -> str | None:
    try:
        with Image.open(io.BytesIO(data)) as img:
            if img.format is None:
                return None
            return ALLOWED_IMAGE_FORMATS.get(img.format)
    except Exception:
        return None


def check_files_used_once(file_indexes: list[int], files_count: int) -> str | None:
    if sorted(file_indexes) != list(range(files_count)):
        return "Каждый загруженный файл должен использоваться ровно один раз."
    return None
