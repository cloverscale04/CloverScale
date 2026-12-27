from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

from app.core.config import settings

router = APIRouter(tags=["System"])


class HealthResponse(BaseModel):
    status: Literal["healthy"]
    service: str
    environment: str
    version: str


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Service health check",
)
async def health_check() -> HealthResponse:
    """Return service health metadata sourced from central settings."""
    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        environment=settings.app_env,
        version=settings.app_version,
    )
