import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.api.router import api_router
from app.api.routes.internal_account import router as internal_account_router
from app.core.config import Settings, settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import configure_logging
from app.database.session import dispose_engine

logger = logging.getLogger(__name__)


class RootResponse(BaseModel):
    message: str
    service: str
    version: str
    environment: str
    status: str
    docs: str


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    """Manage application startup and shutdown lifecycle events."""
    configure_logging(settings.log_level)
    logger.info(
        "Starting %s v%s in %s mode",
        settings.app_name,
        settings.app_version,
        settings.app_env,
    )
    try:
        yield
    finally:
        await dispose_engine()
        logger.info("Shutting down %s", settings.app_name)


def create_app(app_settings: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application instance."""
    cfg = app_settings or settings
    configure_logging(cfg.log_level)

    application = FastAPI(
        title=cfg.app_name,
        version=cfg.app_version,
        description="AI-powered voice receptionist API for CloverScale.",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    register_exception_handlers(application)

    application.add_middleware(
        CORSMiddleware,
        allow_origins=cfg.cors_origins_list,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"],
        expose_headers=["Retry-After"],
    )

    application.include_router(api_router, prefix=cfg.api_v1_prefix)
    application.include_router(internal_account_router)

    @application.get(
        "/",
        response_model=RootResponse,
        tags=["System"],
        summary="API root information",
    )
    async def root() -> RootResponse:
        return RootResponse(
            message=f"Welcome to {cfg.app_name} API",
            service=cfg.app_name,
            version=cfg.app_version,
            environment=cfg.app_env,
            status="running",
            docs="/docs",
        )

    return application


app = create_app()
