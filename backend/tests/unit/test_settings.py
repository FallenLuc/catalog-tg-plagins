import pytest
from pydantic import ValidationError

from catalog_api.settings import Settings


def settings(env: str = "development", origin: str = "http://example.com") -> Settings:
    return Settings(app_env=env, app_origin=origin, session_ttl_seconds=3600)


class TestValidateOrigin:
    def test_accepts_bare_origin(self):
        assert settings().app_origin.host == "example.com"

    def test_accepts_trailing_slash(self):
        assert settings(origin="http://example.com/").allowed_origin == "http://example.com"

    def test_rejects_path(self):
        with pytest.raises(ValidationError):
            settings(origin="http://example.com/plugins")

    def test_rejects_query(self):
        with pytest.raises(ValidationError):
            settings(origin="http://example.com?a=1")

    def test_rejects_fragment(self):
        with pytest.raises(ValidationError):
            settings(origin="http://example.com#frag")

    def test_rejects_userinfo(self):
        with pytest.raises(ValidationError):
            settings(origin="http://user@example.com")


class TestProductionRules:
    def test_production_requires_https(self):
        with pytest.raises(ValidationError):
            settings(env="production", origin="http://example.com")

    def test_production_accepts_https(self):
        assert settings(env="production", origin="https://example.com").cookie_secure is True

    def test_development_cookie_is_not_secure(self):
        assert settings(env="development").cookie_secure is False


class TestAllowedOrigin:
    def test_strips_trailing_slash(self):
        assert settings(origin="http://example.com/").allowed_origin == "http://example.com"

    def test_keeps_origin_without_slash(self):
        assert settings(origin="http://example.com").allowed_origin == "http://example.com"
