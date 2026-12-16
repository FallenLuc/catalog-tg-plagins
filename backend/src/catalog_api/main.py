from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from catalog_api.errors import AccessError, error_body
from catalog_api.frontend import configure_frontend
from catalog_api.media import configure_media
from catalog_api.routers.auth import auth_router
from catalog_api.routers.plugins import plugins_router
from catalog_api.routers.tags import tags_router

load_dotenv("../.env")  # .env лежит в корне репозитория TODO разобраться перед деплоем.
app = FastAPI(title="Каталог плагинов")
api_router = APIRouter(prefix="/api")


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    fields: dict[str, str] = {}

    for err in exc.errors():
        loc = [str(part) for part in err.get("loc", []) if part not in ("body", "query", "path")]
        key = ".".join(loc) or "request"
        fields[key] = str(err.get("msg", "Некорректное значение"))

    return JSONResponse(
        status_code=422,
        content=error_body("validation_error", "Некорректные данные запроса.", fields),
    )


@app.exception_handler(Exception)
async def internal_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    return JSONResponse(
        status_code=500,
        content=error_body("internal_error", "Внутренняя ошибка сервера."),
    )


@app.exception_handler(AccessError)
async def access_error_handler(request: Request, exc: AccessError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content=error_body(exc.code, exc.message),
        headers={"Cache-Control": "private, no-store"},
    )


@api_router.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/health", include_in_schema=False)
def health_root() -> dict[str, str]:
    """Liveness-эндпоинт для внешних проверок, которые стучат в корневой `/health`."""
    return {"status": "ok"}


api_router.include_router(tags_router)
api_router.include_router(plugins_router)
api_router.include_router(auth_router)
app.include_router(api_router)

configure_media(app)
configure_frontend(app)
