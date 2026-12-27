import logging
from collections.abc import AsyncIterator
from typing import Any

from sqlalchemy.engine import make_url
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import Settings, get_settings

logger = logging.getLogger(__name__)

_engine: AsyncEngine | None = None
_session_factory: async_sessionmaker[AsyncSession] | None = None


def build_connect_args(url: str, *, connect_timeout: int = 10) -> dict[str, Any]:
    """Build Psycopg 3 connect args safe for Neon pooled connections."""
    parsed = make_url(url)
    host = (parsed.host or "").lower()
    args: dict[str, Any] = {"connect_timeout": connect_timeout}

    # Disable server-side prepared statements on PgBouncer transaction poolers.
    if "-pooler" in host or "pgbouncer" in host:
        args["prepare_threshold"] = None

    return args


def get_engine(app_settings: Settings | None = None) -> AsyncEngine:
    """Return the singleton async SQLAlchemy engine, creating it on first use."""
    global _engine, _session_factory

    if _engine is None:
        cfg = app_settings or get_settings()
        db_uri = cfg.sqlalchemy_database_uri
        connect_args = build_connect_args(
            db_uri,
            connect_timeout=cfg.db_connect_timeout,
        )
        _engine = create_async_engine(
            db_uri,
            echo=cfg.db_echo,
            pool_pre_ping=True,
            pool_size=cfg.db_pool_size,
            max_overflow=cfg.db_max_overflow,
            pool_timeout=cfg.db_pool_timeout,
            pool_recycle=cfg.db_pool_recycle,
            connect_args=connect_args,
        )
        _session_factory = async_sessionmaker(
            bind=_engine,
            class_=AsyncSession,
            expire_on_commit=False,
        )
        logger.info("Initialized async SQLAlchemy engine")

    return _engine


def get_session_factory(
    app_settings: Settings | None = None,
) -> async_sessionmaker[AsyncSession]:
    """Return the singleton async session factory."""
    if _session_factory is None:
        get_engine(app_settings)
    assert _session_factory is not None
    return _session_factory


async def get_db_session() -> AsyncIterator[AsyncSession]:
    """FastAPI dependency yielding a scoped AsyncSession with rollback on error."""
    session_factory = get_session_factory()
    async with session_factory() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise


async def dispose_engine() -> None:
    """Dispose the shared async engine and reset cached references on shutdown."""
    global _engine, _session_factory

    if _engine is not None:
        await _engine.dispose()
        logger.info("Disposed async SQLAlchemy engine")

    _engine = None
    _session_factory = None
