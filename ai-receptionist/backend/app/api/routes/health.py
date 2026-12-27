from typing import Literal

from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel

from app.core.config import settings
from app.database.health import (
    DatabaseHealthStatus,
    PgVectorStatus,
    check_database_health,
    verify_pgvector_extension,
)

router = APIRouter(tags=["System"])


class HealthResponse(BaseModel):
    status: Literal["healthy"]
    service: str
    environment: str
    version: str
    database: DatabaseHealthStatus


class DatabaseHealthResponse(BaseModel):
    status: Literal["healthy", "degraded"]
    service: str
    environment: str
    version: str
    database: DatabaseHealthStatus
    pgvector: PgVectorStatus


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Service health check",
)
async def health_check() -> HealthResponse:
    """Return application health alongside sanitized database connectivity status."""
    db_status = await check_database_health()
    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        environment=settings.app_env,
        version=settings.app_version,
        database=db_status,
    )


@router.get(
    "/health/db",
    response_model=DatabaseHealthResponse,
    responses={
        status.HTTP_503_SERVICE_UNAVAILABLE: {
            "model": DatabaseHealthResponse,
            "description": "Database is unavailable or not configured.",
        }
    },
    summary="Database and pgvector health check",
)
async def database_health_check() -> JSONResponse:
    """Verify PostgreSQL connectivity and pgvector extension metadata."""
    db_status = await check_database_health()
    if db_status.connected:
        pgvector_status = await verify_pgvector_extension()
    else:
        pgvector_status = PgVectorStatus(
            installed=False,
            message="Database unavailable; pgvector check skipped.",
        )

    payload = DatabaseHealthResponse(
        status="healthy" if db_status.connected else "degraded",
        service=settings.app_name,
        environment=settings.app_env,
        version=settings.app_version,
        database=db_status,
        pgvector=pgvector_status,
    )
    http_status = (
        status.HTTP_200_OK
        if db_status.connected
        else status.HTTP_503_SERVICE_UNAVAILABLE
    )
    return JSONResponse(status_code=http_status, content=payload.model_dump())
