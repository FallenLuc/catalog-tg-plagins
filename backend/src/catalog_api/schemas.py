import re

from pydantic import BaseModel, field_validator


class TagRead(BaseModel):
    id: int
    text: str


class AdminTagRead(TagRead):
    telegram_channel_id: str | None


class TagFields(BaseModel):
    text: str
    telegram_channel_id: str | None = None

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


class TagCreate(TagFields):
    pass


class TagUpdate(TagFields):
    telegram_channel_id: str | None


class ImageRead(BaseModel):
    id: int
    url: str


class PluginRead(BaseModel):
    id: int
    name: str
    description: str
    external_url: str | None
    price: str | None
    tags: list[TagRead]
    images: list[ImageRead]


class PluginListRead(BaseModel):
    items: list[PluginRead]
    page: int
    page_size: int
    total: int
