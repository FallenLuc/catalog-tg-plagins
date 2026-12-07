from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from catalog_api.db import get_db
from catalog_api.models import Tag
from catalog_api.schemas import TagRead

tags_router = APIRouter(prefix="/tags", tags=["tags"])


def get_tags(db: Annotated[Session, Depends(get_db)]) -> list[TagRead]:
    stmt = select(Tag.id, Tag.text).order_by(Tag.text, Tag.id)
    return [TagRead(id=row.id, text=row.text) for row in db.execute(stmt)]


@tags_router.get("")
def list_tags(tags: Annotated[list[TagRead], Depends(get_tags)]) -> list[TagRead]:
    return tags
