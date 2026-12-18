"""Тесты справочника тегов: публичный список и админ-CRUD."""

from fastapi.testclient import TestClient


def create_tag(client: TestClient, text: str, channel_id: str | None = None):
    body: dict = {"text": text}
    if channel_id is not None:
        body["telegram_channel_id"] = channel_id
    return client.post("/api/admin/tags", json=body)


# --- публичный список ------------------------------------------------------


def test_list_tags_sorted_by_text(client, admin_client):
    create_tag(admin_client, "Титры")
    create_tag(admin_client, "Звук")
    create_tag(admin_client, "Плёнка")

    response = client.get("/api/tags")

    assert response.status_code == 200
    assert [tag["text"] for tag in response.json()] == ["Звук", "Плёнка", "Титры"]


def test_list_tags_empty(client):
    response = client.get("/api/tags")

    assert response.status_code == 200
    assert response.json() == []


def test_public_list_does_not_expose_channel_id(client, admin_client):
    create_tag(admin_client, "Звук", channel_id="-1001234567890")

    response = client.get("/api/tags")

    assert "telegram_channel_id" not in response.json()[0]


# --- чтение одного тега ----------------------------------------------------


def test_get_tag_by_id(admin_client):
    tag_id = create_tag(admin_client, "Звук", "-100123").json()["id"]

    response = admin_client.get(f"/api/admin/tags/{tag_id}")

    assert response.status_code == 200
    assert response.json() == {"id": tag_id, "text": "Звук", "telegram_channel_id": "-100123"}


def test_get_tag_not_found(admin_client):
    response = admin_client.get("/api/admin/tags/9999")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "tag_not_found"


# --- создание --------------------------------------------------------------


def test_create_tag(admin_client):
    response = create_tag(admin_client, "Звук", "-100123")

    assert response.status_code == 201
    body = response.json()
    assert body["text"] == "Звук"
    assert body["telegram_channel_id"] == "-100123"
    assert isinstance(body["id"], int)


def test_create_tag_normalizes_text(admin_client):
    response = create_tag(admin_client, "  Звук  ")

    assert response.status_code == 201
    assert response.json()["text"] == "Звук"


def test_create_tag_conflict_is_case_and_space_insensitive(admin_client):
    create_tag(admin_client, "Отчёты")

    response = create_tag(admin_client, " отчёты ")

    assert response.status_code == 409
    assert response.json()["error"]["code"] == "tag_text_conflict"


def test_create_tag_rejects_empty_text(admin_client):
    response = create_tag(admin_client, "   ")

    assert response.status_code == 422


# --- редактирование --------------------------------------------------------


def test_update_tag(admin_client):
    tag_id = create_tag(admin_client, "Звук", "-100").json()["id"]

    response = admin_client.put(
        f"/api/admin/tags/{tag_id}", json={"text": "Титры", "telegram_channel_id": None}
    )

    assert response.status_code == 200
    assert response.json() == {"id": tag_id, "text": "Титры", "telegram_channel_id": None}


def test_update_tag_conflict_with_other_tag(admin_client):
    create_tag(admin_client, "Звук")
    other_id = create_tag(admin_client, "Титры").json()["id"]

    response = admin_client.put(
        f"/api/admin/tags/{other_id}", json={"text": "Звук", "telegram_channel_id": None}
    )

    assert response.status_code == 409
    assert response.json()["error"]["code"] == "tag_text_conflict"


def test_update_tag_not_found(admin_client):
    response = admin_client.put(
        "/api/admin/tags/9999", json={"text": "X", "telegram_channel_id": None}
    )

    assert response.status_code == 404


# --- удаление --------------------------------------------------------------


def test_delete_tag(admin_client):
    tag_id = create_tag(admin_client, "Звук").json()["id"]

    response = admin_client.delete(f"/api/admin/tags/{tag_id}")

    assert response.status_code == 204
    assert admin_client.get(f"/api/admin/tags/{tag_id}").status_code == 404


def test_delete_tag_not_found(admin_client):
    assert admin_client.delete("/api/admin/tags/9999").status_code == 404


# --- проверка имени --------------------------------------------------------


def test_check_free_name(admin_client):
    response = admin_client.get("/api/admin/tags/check", params={"name": "Свободно"})

    assert response.status_code == 204


def test_check_taken_name(admin_client):
    create_tag(admin_client, "Звук")

    response = admin_client.get("/api/admin/tags/check", params={"name": "звук"})

    assert response.status_code == 409
    assert response.json()["error"]["code"] == "tag_text_conflict"


def test_check_empty_name(admin_client):
    response = admin_client.get("/api/admin/tags/check", params={"name": "   "})

    assert response.status_code == 422
