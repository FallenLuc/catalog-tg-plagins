from pydantic import BaseModel


class TagRead(BaseModel):
    id: int
    text: str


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
