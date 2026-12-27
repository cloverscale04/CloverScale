import logging
from time import perf_counter
from typing import Literal

from pydantic import BaseModel
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncEngine

from app.core.config import Settings, get_settings
from app.database.session import get_engine

logger = logging.getLogger(__name__)


class DatabaseHealthStatus(BaseModel):
    """Structured database connectivity check result without sensitive details."""

    status: Literal["connected", "unavailable", "unconfigured"]
    connected: bool
    latency_ms: float | None = None
    message: str | None = None


class PgVectorStatus(BaseModel):
    """Read-only verification result for the PostgreSQL pgvector extension."""

    installed: bool
    extension: str = "vector"
    version: str | None = None
    message: str | None = None


async def check_database_health(
    *,
    engine: AsyncEngine | None = None,
    app_settings: Settings | None = None,
) -> DatabaseHealthStatus:
    """Execute a lightweight SELECT 1 probe and return sanitized health metadata."""
    cfg = app_settings or get_settings()
    if engine is None and not cfg.is_database_configured:
        return DatabaseHealthStatus(
            status="unconfigured",
            connected=False,
            message="Database connection is not configured.",
        )

    start = perf_counter()
    try:
        active_engine = engine or get_engine(cfg)
        async with active_engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            result.scalar_one()
        latency_ms = round((perf_counter() - start) * 1000, 2)
        return DatabaseHealthStatus(
            status="connected",
            connected=True,
            latency_ms=latency_ms,
        )
    except (SQLAlchemyError, OSError, TimeoutError, ValueError) as exc:
        logger.warning("Database health check failed: %s", type(exc).__name__)
        return DatabaseHealthStatus(
            status="unavailable",
            connected=False,
            message="Database connection failed.",
        )


async def verify_pgvector_extension(
    *,
    engine: AsyncEngine | None = None,
    app_settings: Settings | None = None,
) -> PgVectorStatus:
    """Read-only check confirming whether the pgvector extension is installed."""
    cfg = app_settings or get_settings()
    if engine is None and not cfg.is_database_configured:
        return PgVectorStatus(
            installed=False,
            message="Database connection is not configured.",
        )

    try:
        active_engine = engine or get_engine(cfg)
        async with active_engine.connect() as conn:
            result = await conn.execute(
                text(
                    "SELECT extname, extversion "
                    "FROM pg_extension "
                    "WHERE extname = :ext_name"
                ),
                {"ext_name": "vector"},
            )
            row = result.first()
    except (SQLAlchemyError, OSError, TimeoutError, ValueError) as exc:
        logger.warning("pgvector verification failed: %s", type(exc).__name__)
        return PgVectorStatus(
            installed=False,
            message="Unable to verify pgvector extension.",
        )

    if row is None:
        return PgVectorStatus(
            installed=False,
            message="pgvector extension is not installed.",
        )

    return PgVectorStatus(
        installed=True,
        extension=str(row[0]),
        version=str(row[1]),
    )
