import json
import os
import tempfile
from collections.abc import Iterator
from pathlib import Path

import pytest
from dotenv import load_dotenv
from sqlalchemy import URL, create_engine, text
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker

REPO_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(REPO_ROOT / ".env")

_TEST_MEDIA_DIR = Path(tempfile.mkdtemp(prefix="catalog-test-media-"))
os.environ["MEDIA_DIR"] = str(_TEST_MEDIA_DIR)

from fastapi.testclient import TestClient  # noqa: E402

from catalog_api.db import get_db  # noqa: E402
from catalog_api.main import app  # noqa: E402
from catalog_api.models import Base, User  # noqa: E402
from catalog_api.passwords import hash_password  # noqa: E402
from catalog_api.settings import Settings, get_settings  # noqa: E402

ORIGIN = "http://testserver"
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "correct-horse-battery-staple"

TEST_SETTINGS = Settings(
    app_env="development",
    app_origin=ORIGIN,
    session_ttl_seconds=3600,
)


def _make_url(database: str) -> URL:
    return URL.create(
        drivername="postgresql+psycopg",
        username=os.getenv("POSTGRES_USER", "catalog"),
        password=os.environ["POSTGRES_PASSWORD"],
        host=os.getenv("POSTGRES_HOST", "127.0.0.1"),
        port=int(os.getenv("POSTGRES_PORT", "5432")),
        database=database,
    )


TEST_DB_NAME = f"{os.getenv('POSTGRES_DB', 'catalog')}_test"


def _ensure_test_database() -> None:
    admin_engine = create_engine(_make_url("postgres"), isolation_level="AUTOCOMMIT")
    try:
        with admin_engine.connect() as conn:
            exists = conn.execute(
                text("SELECT 1 FROM pg_database WHERE datname = :name"),
                {"name": TEST_DB_NAME},
            ).scalar()
            if not exists:
                conn.execute(text(f'CREATE DATABASE "{TEST_DB_NAME}"'))
    finally:
        admin_engine.dispose()


@pytest.fixture(scope="session")
def engine() -> Iterator[Engine]:
    _ensure_test_database()
    test_engine = create_engine(_make_url(TEST_DB_NAME))
    Base.metadata.create_all(test_engine)
    yield test_engine
    test_engine.dispose()


@pytest.fixture(scope="session")
def session_factory(engine: Engine) -> sessionmaker[Session]:
    return sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


@pytest.fixture(scope="session", autouse=True)
def _override_dependencies(session_factory: sessionmaker[Session]) -> Iterator[None]:
    def override_get_db() -> Iterator[Session]:
        with session_factory() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_settings] = lambda: TEST_SETTINGS
    yield
    app.dependency_overrides.clear()


@pytest.fixture(autouse=True)
def _reset_db(engine: Engine) -> Iterator[None]:
    tables = "users, auth_sessions, plugins, tags, plugin_images, plugin_tags"
    with engine.begin() as conn:
        conn.execute(text(f"TRUNCATE TABLE {tables} RESTART IDENTITY CASCADE"))
    yield


@pytest.fixture()
def db_session(session_factory: sessionmaker[Session]) -> Iterator[Session]:
    with session_factory() as session:
        yield session


@pytest.fixture()
def admin_user(_reset_db: None, db_session: Session) -> User:
    user = User(
        username=ADMIN_USERNAME,
        password_hash=hash_password(ADMIN_PASSWORD),
        role="admin",
    )
    db_session.add(user)
    db_session.commit()
    return user


@pytest.fixture()
def client() -> Iterator[TestClient]:
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture()
def admin_client(admin_user: User) -> Iterator[TestClient]:
    with TestClient(app, headers={"Origin": ORIGIN}) as test_client:
        response = test_client.post(
            "/api/auth/login",
            json={"username": ADMIN_USERNAME, "password": ADMIN_PASSWORD},
        )
        assert response.status_code == 200, response.text
        yield test_client


def payload_json(**fields) -> str:
    return json.dumps(fields, ensure_ascii=False)


def make_image_bytes(image_format: str = "PNG", size: tuple[int, int] = (4, 4)) -> bytes:
    from io import BytesIO

    from PIL import Image

    buffer = BytesIO()
    Image.new("RGB", size, (255, 0, 0)).save(buffer, format=image_format)
    return buffer.getvalue()
