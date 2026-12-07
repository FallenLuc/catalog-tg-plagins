from fastapi import APIRouter, FastAPI

from catalog_api.frontend import configure_frontend
from catalog_api.routers.plugins import plugins_router
from catalog_api.routers.tags import tags_router

app = FastAPI(title="Каталог плагинов")
api_router = APIRouter(prefix="/api")


@api_router.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}


api_router.include_router(tags_router)
api_router.include_router(plugins_router)
app.include_router(api_router)

configure_frontend(app)
