from fastapi.testclient import TestClient

from catalog_api.main import app
from catalog_api.routers.tags import get_tags
from catalog_api.schemas import TagRead


def fake_get_tags() -> list[TagRead]:
    return [
        TagRead(id=1, text="Звук"),
        TagRead(id=2, text="Титры"),
    ]


def test_list_tags(monkeypatch):
    monkeypatch.setitem(app.dependency_overrides, get_tags, fake_get_tags)

    with TestClient(app) as client:
        response = client.get("/api/tags")

    assert response.status_code == 200
    assert response.json() == [
        {"id": 1, "text": "Звук"},
        {"id": 2, "text": "Титры"},
    ]
