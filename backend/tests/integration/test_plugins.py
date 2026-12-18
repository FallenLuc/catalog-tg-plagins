"""Тесты плагинов: каталог, карточка и админ-CRUD с изображениями."""

import json

from conftest import make_image_bytes, payload_json
from fastapi.testclient import TestClient

PLUGIN_FIELDS = {
    "name": "Плагин",
    "description": "",
    "external_url": None,
    "price": "990 ₽",
    "tag_ids": [],
    "images": [],
}


def create_tag(client: TestClient, text: str) -> dict:
    return client.post("/api/admin/tags", json={"text": text}).json()


def create_plugin(client: TestClient, *, files=None, **overrides) -> TestClient.__class__:
    fields = {**PLUGIN_FIELDS, **overrides}
    response = client.post(
        "/api/plugins",
        data={"payload": payload_json(**fields)},
        files=files or [],
    )
    return response


# --- каталог ---------------------------------------------------------------


def test_list_plugins_empty(client):
    response = client.get("/api/plugins")

    assert response.status_code == 200
    assert response.json() == {"items": [], "page": 1, "page_size": 20, "total": 0}


def test_list_plugins_sorted_by_name(client, admin_client):
    create_plugin(admin_client, name="Beta")
    create_plugin(admin_client, name="Alpha")
    create_plugin(admin_client, name="Gamma")

    response = client.get("/api/plugins")

    assert [p["name"] for p in response.json()["items"]] == ["Alpha", "Beta", "Gamma"]
    assert response.json()["total"] == 3


def test_search_matches_name_case_insensitive(client, admin_client):
    create_plugin(admin_client, name="Film Grain")
    create_plugin(admin_client, name="Other")

    response = client.get("/api/plugins", params={"q": "grain"})

    assert response.json()["total"] == 1
    assert response.json()["items"][0]["name"] == "Film Grain"


def test_search_matches_description(client, admin_client):
    create_plugin(admin_client, name="One", description="уникальное слово")
    create_plugin(admin_client, name="Two", description="другое")

    response = client.get("/api/plugins", params={"q": "уникальное"})

    assert response.json()["total"] == 1
    assert response.json()["items"][0]["name"] == "One"


def test_filter_by_tag(client, admin_client):
    sound = create_tag(admin_client, "Звук")["id"]
    titles = create_tag(admin_client, "Титры")["id"]
    create_plugin(admin_client, name="A", tag_ids=[sound])
    create_plugin(admin_client, name="B", tag_ids=[titles])

    response = client.get("/api/plugins", params={"tag_ids": [sound]})

    assert [p["name"] for p in response.json()["items"]] == ["A"]


def test_pagination(client, admin_client):
    for i in range(5):
        create_plugin(admin_client, name=f"Plugin {i:02d}")

    response = client.get("/api/plugins", params={"page": 2, "page_size": 2})
    body = response.json()

    assert body["page"] == 2
    assert body["page_size"] == 2
    assert body["total"] == 5
    assert [p["name"] for p in body["items"]] == ["Plugin 02", "Plugin 03"]


def test_page_beyond_range_returns_empty_with_total(client, admin_client):
    create_plugin(admin_client, name="Only")

    response = client.get("/api/plugins", params={"page": 2})
    body = response.json()

    assert body["items"] == []
    assert body["total"] == 1
    assert body["page"] == 2


def test_invalid_page_returns_422(client):
    response = client.get("/api/plugins", params={"page": 0})

    assert response.status_code == 422


# --- карточка --------------------------------------------------------------


def test_get_plugin_returns_full_shape(client, admin_client):
    created = create_plugin(
        admin_client,
        name="Календарь",
        description="Встречи и сроки",
        external_url="https://example.org/plugins/calendar",
        price="1 490 ₽",
    ).json()

    response = client.get(f"/api/plugins/{created['id']}")
    body = response.json()

    assert response.status_code == 200
    assert body["name"] == "Календарь"
    assert body["description"] == "Встречи и сроки"
    assert body["external_url"] == "https://example.org/plugins/calendar"
    assert body["price"] == "1 490 ₽"
    assert body["tags"] == []
    assert body["images"] == []


def test_get_plugin_not_found(client):
    response = client.get("/api/plugins/9999")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "plugin_not_found"


# --- создание --------------------------------------------------------------


def test_create_plugin_with_tags(admin_client):
    tag_id = create_tag(admin_client, "Звук")["id"]

    response = create_plugin(admin_client, name="Плагин", tag_ids=[tag_id])

    assert response.status_code == 201
    assert [t["text"] for t in response.json()["tags"]] == ["Звук"]


def test_create_plugin_with_images(admin_client):
    files = [
        ("files", ("one.png", make_image_bytes("PNG"), "image/png")),
        ("files", ("two.jpg", make_image_bytes("JPEG"), "image/jpeg")),
    ]
    response = create_plugin(
        admin_client, images=[{"file_index": 0}, {"file_index": 1}], files=files
    )

    assert response.status_code == 201
    images = response.json()["images"]
    assert len(images) == 2
    assert images[0]["url"].endswith(".png")
    assert images[1]["url"].endswith(".jpg")


def test_create_plugin_extra_fields_are_ignored(admin_client):
    payload = json.dumps({**PLUGIN_FIELDS, "id": 999, "tags": [{"id": 1}]}, ensure_ascii=False)

    response = admin_client.post("/api/plugins", data={"payload": payload})

    assert response.status_code == 201
    assert response.json()["id"] != 999


def test_create_plugin_rejects_invalid_payload_json(admin_client):
    response = admin_client.post("/api/plugins", data={"payload": "{not json"})

    assert response.status_code == 422


def test_create_plugin_rejects_empty_name(admin_client):
    response = create_plugin(admin_client, name="   ")

    assert response.status_code == 422


def test_create_plugin_rejects_unknown_tag(admin_client):
    response = create_plugin(admin_client, tag_ids=[9999])

    assert response.status_code == 422
    assert "tag_ids" in response.json()["error"]["fields"]


def test_create_plugin_rejects_existing_image_ref(admin_client):
    response = create_plugin(admin_client, images=[{"id": 1}])

    assert response.status_code == 422


def test_create_plugin_rejects_too_many_images(admin_client):
    response = create_plugin(admin_client, images=[{"file_index": i} for i in range(11)])

    assert response.status_code == 422


def test_create_plugin_rejects_oversized_file(admin_client):
    files = [("files", ("big.png", b"x" * (5 * 1024 * 1024 + 1), "image/png"))]

    response = create_plugin(admin_client, images=[{"file_index": 0}], files=files)

    assert response.status_code == 413
    assert response.json()["error"]["code"] == "file_too_large"


def test_create_plugin_rejects_non_image_file(admin_client):
    files = [("files", ("note.txt", b"hello", "text/plain"))]

    response = create_plugin(admin_client, images=[{"file_index": 0}], files=files)

    assert response.status_code == 422


def test_create_plugin_rejects_unused_file(admin_client):
    files = [("files", ("a.png", make_image_bytes("PNG"), "image/png"))]

    response = create_plugin(admin_client, images=[], files=files)

    assert response.status_code == 422


# --- редактирование --------------------------------------------------------


def test_update_plugin_reorders_images(admin_client):
    files = [
        ("files", ("a.png", make_image_bytes("PNG"), "image/png")),
        ("files", ("b.png", make_image_bytes("PNG"), "image/png")),
    ]
    created = create_plugin(
        admin_client, name="Плагин", images=[{"file_index": 0}, {"file_index": 1}], files=files
    ).json()
    first_id, second_id = created["images"][0]["id"], created["images"][1]["id"]

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={
            "payload": payload_json(
                **{**PLUGIN_FIELDS, "images": [{"id": second_id}, {"id": first_id}]}
            )
        },
    )

    assert response.status_code == 200
    assert [img["id"] for img in response.json()["images"]] == [second_id, first_id]


def test_update_plugin_replaces_image(admin_client):
    created = create_plugin(
        admin_client,
        name="Плагин",
        images=[{"file_index": 0}],
        files=[("files", ("old.png", make_image_bytes("PNG"), "image/png"))],
    ).json()
    old_id = created["images"][0]["id"]

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={"payload": payload_json(**{**PLUGIN_FIELDS, "images": [{"file_index": 0}]})},
        files=[("files", ("new.png", make_image_bytes("PNG"), "image/png"))],
    )

    assert response.status_code == 200
    images = response.json()["images"]
    assert len(images) == 1
    assert images[0]["id"] != old_id


def test_update_plugin_not_found(admin_client):
    response = admin_client.put(
        "/api/plugins/9999", data={"payload": payload_json(**PLUGIN_FIELDS)}
    )

    assert response.status_code == 404


def test_update_plugin_rejects_invalid_payload_json(admin_client):
    created = create_plugin(admin_client).json()

    response = admin_client.put(f"/api/plugins/{created['id']}", data={"payload": "{not json"})

    assert response.status_code == 422


def test_update_plugin_rejects_unknown_tag(admin_client):
    created = create_plugin(admin_client).json()

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={"payload": payload_json(**{**PLUGIN_FIELDS, "tag_ids": [9999]})},
    )

    assert response.status_code == 422
    assert "tag_ids" in response.json()["error"]["fields"]


def test_update_plugin_rejects_too_many_images(admin_client):
    created = create_plugin(admin_client).json()

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={
            "payload": payload_json(
                **{**PLUGIN_FIELDS, "images": [{"file_index": i} for i in range(11)]}
            )
        },
    )

    assert response.status_code == 422


def test_update_plugin_rejects_duplicate_image_id(admin_client):
    created = create_plugin(
        admin_client,
        images=[{"file_index": 0}],
        files=[("files", ("a.png", make_image_bytes("PNG"), "image/png"))],
    ).json()
    image_id = created["images"][0]["id"]

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={
            "payload": payload_json(
                **{**PLUGIN_FIELDS, "images": [{"id": image_id}, {"id": image_id}]}
            )
        },
    )

    assert response.status_code == 422


def test_update_plugin_rejects_foreign_image_id(admin_client):
    created = create_plugin(admin_client).json()

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={"payload": payload_json(**{**PLUGIN_FIELDS, "images": [{"id": 9999}]})},
    )

    assert response.status_code == 422


def test_update_plugin_rejects_non_image_file(admin_client):
    created = create_plugin(admin_client).json()

    response = admin_client.put(
        f"/api/plugins/{created['id']}",
        data={"payload": payload_json(**{**PLUGIN_FIELDS, "images": [{"file_index": 0}]})},
        files=[("files", ("note.txt", b"hello", "text/plain"))],
    )

    assert response.status_code == 422


# --- удаление --------------------------------------------------------------


def test_delete_plugin(admin_client):
    created = create_plugin(admin_client, name="Плагин").json()

    response = admin_client.delete(f"/api/plugins/{created['id']}")

    assert response.status_code == 204
    assert admin_client.get(f"/api/plugins/{created['id']}").status_code == 404


def test_delete_plugin_not_found(admin_client):
    assert admin_client.delete("/api/plugins/9999").status_code == 404


def test_delete_plugin_keeps_tags(admin_client):
    tag_id = create_tag(admin_client, "Звук")["id"]
    created = create_plugin(admin_client, name="Плагин", tag_ids=[tag_id]).json()

    admin_client.delete(f"/api/plugins/{created['id']}")

    assert admin_client.get(f"/api/admin/tags/{tag_id}").status_code == 200


def test_delete_tag_removes_it_from_plugins(client, admin_client):
    tag_id = create_tag(admin_client, "Звук")["id"]
    created = create_plugin(admin_client, name="Плагин", tag_ids=[tag_id]).json()

    admin_client.delete(f"/api/admin/tags/{tag_id}")

    response = client.get(f"/api/plugins/{created['id']}")
    assert response.status_code == 200
    assert response.json()["tags"] == []
