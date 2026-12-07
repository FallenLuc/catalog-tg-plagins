import os
from collections.abc import Iterator
from functools import lru_cache

from sqlalchemy import URL, create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session


def get_database_url() -> URL:
    return URL.create(
        drivername="postgresql+psycopg",
        username=os.getenv("POSTGRES_USER", "catalog"),
        password=os.environ["POSTGRES_PASSWORD"],
        host=os.getenv("POSTGRES_HOST", "127.0.0.1"),
        port=int(os.getenv("POSTGRES_PORT", "5432")),
        database=os.getenv("POSTGRES_DB", "catalog"),
    )


@lru_cache(maxsize=1)
def get_engine() -> Engine:
    return create_engine(get_database_url())


def get_db() -> Iterator[Session]:
    with Session(get_engine()) as session:
        yield session
