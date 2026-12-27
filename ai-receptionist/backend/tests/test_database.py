import asyncio
import os
import sys
from unittest.mock import AsyncMock, MagicMock

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.core.config import Settings, get_settings, normalize_database_url
from app.database import session as db_session
from app.database.base import Base
from app.database.health import check_database_health, verify_pgvector_extension
from app.main import create_app


def _make_mock_engine(
    *,
    execute_return: MagicMock | None = None,
    execute_side_effect: Exception | None = None,
) -> MagicMock:
    conn = AsyncMock()
    if execute_side_effect is not None:
        conn.execute.side_effect = execute_side_effect
    else:
        conn.execute.return_value = execute_return

    connect_cm = AsyncMock()
    connect_cm.__aenter__.return_value = conn
    connect_cm.__aexit__.return_value = False

    engine = MagicMock()
    engine.connect.return_value = connect_cm
    engine.dispose = AsyncMock()
    return engine


def test_normalize_database_url_converts_scheme_and_preserves_query() -> None:
    raw = (
        "postgresql://user:pass@ep-demo-pooler.us-east-1.aws.neon.tech/neondb"
        "?sslmode=require&channel_binding=require"
    )
    normalized = normalize_database_url(raw)

    assert normalized.startswith("postgresql+psycopg://")
    assert "sslmode=require" in normalized
    assert "channel_binding=require" in normalized


def test_normalize_database_url_enforces_ssl_for_remote_hosts() -> None:
    raw = "postgres://user:pass@ep-demo.us-east-1.aws.neon.tech/neondb"
    normalized = normalize_database_url(raw, require_ssl=True)

    assert normalized.startswith("postgresql+psycopg://")
    assert "sslmode=require" in normalized


def test_normalize_database_url_skips_ssl_for_localhost() -> None:
    raw = "postgresql://user:pass@localhost:5432/testdb"
    normalized = normalize_database_url(raw, require_ssl=True)

    assert normalized.startswith("postgresql+psycopg://")
    assert "sslmode=" not in normalized


def test_settings_mask_credentials_and_require_unpooled_for_migrations() -> None:
    cfg = Settings(
        _env_file=None,
        database_url="postgresql://demo_user:super_secret_pw@ep-pooler.neon.tech/db",
        database_url_unpooled=None,
    )

    assert cfg.is_database_configured is True
    assert cfg.is_migration_database_configured is False
    assert "super_secret_pw" not in repr(cfg)
    assert "super_secret_pw" not in str(cfg)

    with pytest.raises(ValueError, match="DATABASE_URL_UNPOOLED"):
        _ = cfg.sqlalchemy_migration_uri


def test_build_connect_args_disables_prepared_statements_for_pooler() -> None:
    pooled = (
        "postgresql+psycopg://user:pass@ep-demo-pooler.us-east-1.aws.neon.tech/neondb"
    )
    direct = "postgresql+psycopg://user:pass@ep-demo.us-east-1.aws.neon.tech/neondb"

    pooled_args = db_session.build_connect_args(pooled, connect_timeout=12)
    direct_args = db_session.build_connect_args(direct, connect_timeout=12)

    assert pooled_args == {"connect_timeout": 12, "prepare_threshold": None}
    assert direct_args == {"connect_timeout": 12}


def test_declarative_base_has_naming_convention() -> None:
    assert "pk" in Base.metadata.naming_convention
    assert "fk" in Base.metadata.naming_convention


async def test_get_db_session_yields_and_rolls_back_on_error(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    mock_session = AsyncMock()
    session_cm = AsyncMock()
    session_cm.__aenter__.return_value = mock_session
    session_cm.__aexit__.return_value = False
    factory = MagicMock(return_value=session_cm)

    monkeypatch.setattr(db_session, "get_session_factory", lambda: factory)

    gen = db_session.get_db_session()
    yielded = await anext(gen)
    assert yielded is mock_session

    with pytest.raises(RuntimeError, match="boom"):
        await gen.athrow(RuntimeError("boom"))

    mock_session.rollback.assert_awaited_once()


async def test_dispose_engine_cleans_up_singleton(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    mock_engine = MagicMock()
    mock_engine.dispose = AsyncMock()
    monkeypatch.setattr(db_session, "_engine", mock_engine)
    monkeypatch.setattr(db_session, "_session_factory", MagicMock())

    await db_session.dispose_engine()

    mock_engine.dispose.assert_awaited_once()
    assert db_session._engine is None
    assert db_session._session_factory is None


async def test_check_database_health_unconfigured() -> None:
    cfg = Settings(_env_file=None, database_url=None)
    result = await check_database_health(app_settings=cfg)

    assert result.status == "unconfigured"
    assert result.connected is False


async def test_check_database_health_connected() -> None:
    scalar_result = MagicMock()
    scalar_result.scalar_one.return_value = 1
    engine = _make_mock_engine(execute_return=scalar_result)

    result = await check_database_health(engine=engine)

    assert result.status == "connected"
    assert result.connected is True
    assert result.latency_ms is not None


async def test_check_database_health_sanitizes_errors() -> None:
    secret = "ultra_secret_password"
    err = OperationalError("SELECT 1", {}, Exception(secret))
    engine = _make_mock_engine(execute_side_effect=err)

    result = await check_database_health(engine=engine)

    assert result.status == "unavailable"
    assert result.connected is False
    assert result.message == "Database connection failed."
    assert secret not in (result.message or "")


async def test_verify_pgvector_extension_installed() -> None:
    row_result = MagicMock()
    row_result.first.return_value = ("vector", "0.8.7")
    engine = _make_mock_engine(execute_return=row_result)

    result = await verify_pgvector_extension(engine=engine)

    assert result.installed is True
    assert result.extension == "vector"
    assert result.version == "0.8.7"


async def test_verify_pgvector_extension_missing() -> None:
    row_result = MagicMock()
    row_result.first.return_value = None
    engine = _make_mock_engine(execute_return=row_result)

    result = await verify_pgvector_extension(engine=engine)

    assert result.installed is False
    assert result.version is None


async def test_verify_pgvector_extension_handles_error() -> None:
    secret = "hidden_db_secret"
    err = OperationalError("SELECT extname", {}, Exception(secret))
    engine = _make_mock_engine(execute_side_effect=err)

    result = await verify_pgvector_extension(engine=engine)

    assert result.installed is False
    assert result.message == "Unable to verify pgvector extension."
    assert secret not in (result.message or "")


def test_app_lifespan_disposes_engine_on_shutdown(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    dispose_mock = AsyncMock()
    monkeypatch.setattr("app.main.dispose_engine", dispose_mock)

    app = create_app()
    with TestClient(app) as test_client:
        response = test_client.get("/")
        assert response.status_code == 200

    dispose_mock.assert_awaited_once()


@pytest.mark.skipif(
    os.getenv("RUN_DB_INTEGRATION_TESTS") != "1",
    reason="Opt-in live Neon integration test (set RUN_DB_INTEGRATION_TESTS=1).",
)
def test_live_neon_connection_and_pgvector() -> None:
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

    async def _run() -> None:
        cfg = get_settings()
        assert cfg.is_database_configured
        try:
            db_status = await check_database_health(app_settings=cfg)
            assert db_status.connected is True
            vec_status = await verify_pgvector_extension(app_settings=cfg)
            assert vec_status.installed is True
            assert vec_status.version is not None
        finally:
            await db_session.dispose_engine()

    asyncio.run(_run())
