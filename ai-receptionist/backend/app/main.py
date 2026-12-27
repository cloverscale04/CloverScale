import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from pydantic import BaseModel

from app.api.router import api_router
from app.core.config import settings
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


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    configure_logging(settings.log_level)

    application = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="AI-powered voice receptionist API for CloverScale.",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    register_exception_handlers(application)
    application.include_router(api_router, prefix=settings.api_v1_prefix)

    @application.get(
        "/",
        response_model=RootResponse,
        tags=["System"],
        summary="API root information",
    )
    async def root() -> RootResponse:
        return RootResponse(
            message=f"Welcome to {settings.app_name} API",
            service=settings.app_name,
            version=settings.app_version,
            environment=settings.app_env,
            status="running",
            docs="/docs",
        )

    return application


app = create_app()
