FROM node:22-alpine AS frontend-build

WORKDIR /src/frontend
RUN npm install --global pnpm@9.15.2

COPY frontend/package.json frontend/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY frontend/ ./
RUN pnpm run build:prod

RUN find build -type f -name "*.map" -delete


FROM python:3.12-slim AS backend-build

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_PROJECT_ENVIRONMENT=/opt/venv

WORKDIR /app

COPY backend/pyproject.toml backend/uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

COPY backend/src ./src
RUN uv sync --frozen --no-dev --no-editable

FROM python:3.12-slim AS runtime

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PATH="/opt/venv/bin:$PATH" \
    STATIC_DIR=/app/static \
    MEDIA_DIR=/app/media

WORKDIR /app

RUN groupadd --system app && useradd --system --gid app --no-create-home app

COPY --from=backend-build /opt/venv /opt/venv
COPY --from=frontend-build /src/frontend/build /app/static

USER app

EXPOSE 8082

CMD ["uvicorn", "catalog_api.main:app", "--host", "0.0.0.0", "--port", "8082"]
