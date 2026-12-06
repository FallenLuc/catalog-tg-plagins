from typing import Annotated

from fastapi import Depends, FastAPI
from pydantic import BaseModel

app = FastAPI(title="Каталог плагинов")


class Tag(BaseModel):
    id: int
    text: str


def get_tags() -> list[Tag]:
    return [
        Tag(id=3, text="Команда"),
        Tag(id=8, text="Планирование"),
    ]


@app.get("/api/tags")
def list_tags(tags: Annotated[list[Tag], Depends(get_tags)]) -> list[Tag]:
    return tags


@app.get("/api/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}
