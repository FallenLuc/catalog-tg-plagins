from functools import lru_cache
from typing import Literal, Self

from pydantic import AnyHttpUrl, PositiveInt, model_validator
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_env: Literal["development", "production"]
    app_origin: AnyHttpUrl
    session_ttl_seconds: PositiveInt

    @model_validator(mode="after")
    def validate_origin(self) -> Self:
        url = self.app_origin

        if (
            url.username is not None
            or url.password is not None
            or url.path not in ("", "/", None)
            or url.query is not None
            or url.fragment is not None
        ):
            raise ValueError("APP_ORIGIN должен содержать только протокол, хост и порт")

        if self.app_env == "production" and url.scheme != "https":
            raise ValueError("В production APP_ORIGIN должен начинаться с https://")

        return self

    @property
    def allowed_origin(self) -> str:
        return str(self.app_origin).removesuffix("/")

    @property
    def cookie_secure(self) -> bool:
        return self.app_env == "production"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    # Обязательные поля заполняются pydantic-settings из переменных окружения,
    # поэтому конструктор без аргументов валиден (pyright об этом не знает).
    return Settings()  # pyright: ignore[reportCallIssue]
