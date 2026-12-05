from fastapi.testclient import TestClient

from catalog_api.main import Tag, app, get_tags


def fake_get_tags() -> list[Tag]:
    return [Tag(id=99, text="Тестовый тег")]


def test_list_tags(monkeypatch):
    monkeypatch.setitem(app.dependency_overrides, get_tags, fake_get_tags)

    with TestClient(app) as client:
        response = client.get("/api/tags")

    assert response.status_code == 200
    assert response.json() == [{"id": 99, "text": "Тестовый тег"}]
