from __future__ import annotations

import mimetypes
import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse, Response

INDEX_FILE = "index.html"

_ASSET_SUFFIXES = {
    ".js",
    ".mjs",
    ".css",
    ".map",
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".svg",
    ".ico",
    ".woff",
    ".woff2",
    ".ttf",
    ".otf",
    ".eot",
    ".txt",
    ".json",
    ".xml",
    ".webmanifest",
}

_MEDIA_TYPES = {
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".css": "text/css",
    ".html": "text/html",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".eot": "application/vnd.ms-fontobject",
    ".txt": "text/plain",
    ".webmanifest": "application/manifest+json",
}


def resolve_static_dir() -> Path | None:
    raw = os.environ.get("STATIC_DIR")
    if not raw:
        return None
    return Path(raw).resolve()


def configure_frontend(app: FastAPI) -> None:
    static_dir = resolve_static_dir()
    if static_dir is None:
        return

    index_path = static_dir / INDEX_FILE
    if not index_path.is_file():
        raise RuntimeError(
            f"Собранный фронтенд не найден: {index_path!s}. "
            "Соберите фронтенд (pnpm run build:prod) или проверьте, "
            "что статика попала в образ."
        )

    def guess_media_type(path: Path) -> str | None:
        return _MEDIA_TYPES.get(path.suffix.lower()) or mimetypes.guess_type(path.name)[0]

    @app.get("/", include_in_schema=False)
    def index() -> Response:
        return FileResponse(index_path, media_type="text/html")

    @app.get("/{full_path:path}", include_in_schema=False)
    def spa(full_path: str) -> Response:
        first_segment = full_path.split("/", 1)[0]
        if first_segment in {"api", "media"}:
            return JSONResponse({"detail": "Not Found"}, status_code=404)

        candidate = (static_dir / full_path).resolve()

        if candidate.is_relative_to(static_dir) and candidate.is_file():
            return FileResponse(candidate, media_type=guess_media_type(candidate))

        if Path(full_path).suffix.lower() in _ASSET_SUFFIXES:
            return JSONResponse({"detail": "Not Found"}, status_code=404)

        return FileResponse(index_path, media_type="text/html")
