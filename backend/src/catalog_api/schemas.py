import re
from typing import Annotated, Self
from urllib.parse import urlparse

from pydantic import BaseModel, Field, field_validator, model_validator


class TagRead(BaseModel):
    id: int
    text: str


class AdminTagRead(TagRead):
    telegram_channel_id: str | None


class _TagValidators:
    """Общие валидаторы полей тега для create/update-схем."""

    @field_validator("text")
    @classmethod
    def normalize_text(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Название тега не может быть пустым.")
        return value

    @field_validator("telegram_channel_id")
    @classmethod
    def validate_channel_id(cls, value: str | None) -> str | None:
        if value is None:
            return None
        value = value.strip()
        if re.fullmatch(r"-?\d+", value) is None:
            raise ValueError("ID канала должен быть числом или null.")
        return value


class TagCreate(_TagValidators, BaseModel):
    text: str
    telegram_channel_id: str | None = None


class TagUpdate(_TagValidators, BaseModel):
    text: str
    telegram_channel_id: str | None


class ImageRead(BaseModel):
    id: int
    url: str


class ImageRef(BaseModel):
    id: int | None = None
    file_index: int | None = None

    @model_validator(mode="after")
    def check_exactly_one(self) -> Self:
        if (self.id is None) == (self.file_index is None):
            raise ValueError("Укажите ровно одно: id или file_index.")
        return self


class PluginRead(BaseModel):
    id: int
    name: str
    description: str
    external_url: str | None
    price: str
    tags: list[TagRead]
    images: list[ImageRead]


class PluginWrite(BaseModel):
    name: str
    description: str
    external_url: str | None
    price: str
    tag_ids: list[Annotated[int, Field(ge=1)]]
    images: list[ImageRef]

    @field_validator("name")
    @classmethod
    def normalize_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Название плагина не может быть пустым.")
        return value

    @field_validator("external_url")
    @classmethod
    def validate_external_url(cls, value: str | None) -> str | None:
        if value is None:
            return None
        value = value.strip()
        if not value:
            return None
        parsed = urlparse(value)
        if parsed.scheme not in ("http", "https") or not parsed.netloc:
            raise ValueError("Ссылка должна быть абсолютным http/https URL.")
        return value

    @field_validator("price")
    @classmethod
    def normalize_price(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Цена обязательна.")
        return value

    @field_validator("tag_ids")
    @classmethod
    def validate_tag_ids(cls, value: list[int]) -> list[int]:
        if len(value) != len(set(value)):
            raise ValueError("ID тегов не должны повторяться.")
        return value


class PluginListRead(BaseModel):
    items: list[PluginRead]
    page: int
    page_size: int
    total: int
