import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles


def resolve_media_dir() -> Path | None:
    raw = os.environ.get("MEDIA_DIR")
    if not raw:
        return None
    return Path(raw).resolve()


def configure_media(app: FastAPI) -> None:
    media_dir = resolve_media_dir()
    if media_dir is None:
        return

    if not media_dir.is_dir():
        raise RuntimeError(f"Папка MEDIA_DIR не найдена: {media_dir}")

    app.mount("/media", StaticFiles(directory=media_dir), name="media")
