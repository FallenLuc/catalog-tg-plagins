from conftest import ADMIN_PASSWORD, ADMIN_USERNAME, ORIGIN

LOGIN_BODY = {"username": ADMIN_USERNAME, "password": ADMIN_PASSWORD}


def test_session_returns_guest_without_cookie(client):
    response = client.get("/api/auth/session")

    assert response.status_code == 200
    assert response.json() == {"role": "guest"}


def test_login_success_sets_session_cookie(client, admin_user):
    response = client.post("/api/auth/login", json=LOGIN_BODY, headers={"Origin": ORIGIN})

    assert response.status_code == 200
    assert response.json() == {"role": "admin"}
    assert "catalog_session" in response.cookies

    session = client.get("/api/auth/session")
    assert session.json() == {"role": "admin"}


def test_login_rejects_wrong_password(client, admin_user):
    response = client.post(
        "/api/auth/login",
        json={"username": ADMIN_USERNAME, "password": "wrong-password"},
        headers={"Origin": ORIGIN},
    )

    assert response.status_code == 401
    assert response.json()["error"]["code"] == "invalid_credentials"


def test_login_rejects_unknown_user(client, admin_user):
    response = client.post(
        "/api/auth/login",
        json={"username": "nobody", "password": "whatever"},
        headers={"Origin": ORIGIN},
    )

    assert response.status_code == 401
    assert response.json()["error"]["code"] == "invalid_credentials"


def test_login_without_origin_is_forbidden(client, admin_user):
    response = client.post("/api/auth/login", json=LOGIN_BODY)

    assert response.status_code == 403
    assert response.json()["error"]["code"] == "origin_forbidden"


def test_logout_revokes_session(admin_client):
    response = admin_client.post("/api/auth/logout")

    assert response.status_code == 204
    assert admin_client.get("/api/auth/session").json() == {"role": "guest"}


def test_logout_is_idempotent(admin_client):
    admin_client.post("/api/auth/logout")
    second = admin_client.post("/api/auth/logout")

    assert second.status_code == 204


def test_protected_route_requires_admin(client):
    response = client.post("/api/admin/tags", json={"text": "Новый тег"})

    assert response.status_code == 401
    assert response.json()["error"]["code"] == "auth_required"


def test_write_without_origin_is_forbidden(client, admin_user):
    login = client.post("/api/auth/login", json=LOGIN_BODY, headers={"Origin": ORIGIN})
    assert login.status_code == 200

    response = client.post("/api/admin/tags", json={"text": "Новый тег"})

    assert response.status_code == 403
    assert response.json()["error"]["code"] == "origin_forbidden"
