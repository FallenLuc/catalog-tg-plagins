from fastapi.responses import JSONResponse

from catalog_api.db import get_database_url
from catalog_api.frontend import resolve_static_dir
from catalog_api.helpers import delete_image_files, save_new_images
from catalog_api.media import resolve_media_dir


class TestResolveMediaDir:
    def test_returns_path_when_env_is_set(self, monkeypatch, tmp_path):
        monkeypatch.setenv("MEDIA_DIR", str(tmp_path))

        assert resolve_media_dir() == tmp_path.resolve()

    def test_returns_none_when_env_is_unset(self, monkeypatch):
        monkeypatch.delenv("MEDIA_DIR", raising=False)

        assert resolve_media_dir() is None


class TestResolveStaticDir:
    def test_returns_none_when_env_is_unset(self, monkeypatch):
        monkeypatch.delenv("STATIC_DIR", raising=False)

        assert resolve_static_dir() is None

    def test_returns_path_when_env_is_set(self, monkeypatch, tmp_path):
        monkeypatch.setenv("STATIC_DIR", str(tmp_path))

        assert resolve_static_dir() == tmp_path.resolve()


class TestGetDatabaseUrl:
    def test_builds_url_from_env(self, monkeypatch):
        monkeypatch.setenv("POSTGRES_USER", "catalog")
        monkeypatch.setenv("POSTGRES_PASSWORD", "secret")
        monkeypatch.setenv("POSTGRES_HOST", "127.0.0.1")
        monkeypatch.setenv("POSTGRES_PORT", "5432")
        monkeypatch.setenv("POSTGRES_DB", "catalog")

        url = get_database_url()

        assert url.drivername == "postgresql+psycopg"
        assert url.username == "catalog"
        assert url.database == "catalog"


class TestDeleteImageFiles:
    def test_removes_files(self, monkeypatch, tmp_path):
        monkeypatch.setenv("MEDIA_DIR", str(tmp_path))
        target = tmp_path / "uploads" / "to-delete.png"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(b"x")

        delete_image_files(["uploads/to-delete.png"])

        assert not target.exists()

    def test_missing_files_do_not_raise(self, monkeypatch, tmp_path):
        monkeypatch.setenv("MEDIA_DIR", str(tmp_path))

        delete_image_files(["uploads/does-not-exist.png"])

    def test_noop_when_media_dir_is_unset(self, monkeypatch):
        monkeypatch.delenv("MEDIA_DIR", raising=False)

        delete_image_files(["uploads/x.png"])


class TestSaveNewImages:
    def test_returns_500_when_media_dir_is_unset(self, monkeypatch):
        monkeypatch.delenv("MEDIA_DIR", raising=False)

        result = save_new_images([], [])

        assert isinstance(result, JSONResponse)
        assert result.status_code == 500
