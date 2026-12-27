from unittest.mock import AsyncMock

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.database.health import DatabaseHealthStatus, PgVectorStatus
from app.main import app

client = TestClient(app)


def test_health_returns_ok(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="connected",
                connected=True,
                latency_ms=4.2,
            )
        ),
    )

    response = client.get(f"{settings.api_v1_prefix}/health")
    assert response.status_code == 200


def test_health_returns_healthy_status(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="connected",
                connected=True,
                latency_ms=4.2,
            )
        ),
    )

    response = client.get(f"{settings.api_v1_prefix}/health")
    payload = response.json()

    assert payload["status"] == "healthy"
    assert payload["database"]["status"] == "connected"
    assert payload["database"]["connected"] is True


def test_health_returns_app_name_and_environment(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="unconfigured",
                connected=False,
                message="Database connection is not configured.",
            )
        ),
    )

    response = client.get(f"{settings.api_v1_prefix}/health")
    payload = response.json()

    assert payload["status"] == "healthy"
    assert payload["service"] == settings.app_name
    assert payload["environment"] == settings.app_env
    assert payload["version"] == settings.app_version
    assert payload["database"]["status"] == "unconfigured"
    assert payload["database"]["connected"] is False


def test_database_health_returns_200_with_pgvector(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="connected",
                connected=True,
                latency_ms=6.5,
            )
        ),
    )
    monkeypatch.setattr(
        "app.api.routes.health.verify_pgvector_extension",
        AsyncMock(
            return_value=PgVectorStatus(
                installed=True,
                extension="vector",
                version="0.8.7",
            )
        ),
    )

    response = client.get(f"{settings.api_v1_prefix}/health/db")
    payload = response.json()

    assert response.status_code == 200
    assert payload["status"] == "healthy"
    assert payload["database"]["connected"] is True
    assert payload["pgvector"]["installed"] is True
    assert payload["pgvector"]["extension"] == "vector"
    assert payload["pgvector"]["version"] == "0.8.7"


def test_database_health_returns_503_when_unavailable(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    pgvector_mock = AsyncMock()
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="unavailable",
                connected=False,
                message="Database connection failed.",
            )
        ),
    )
    monkeypatch.setattr(
        "app.api.routes.health.verify_pgvector_extension",
        pgvector_mock,
    )

    response = client.get(f"{settings.api_v1_prefix}/health/db")
    payload = response.json()

    assert response.status_code == 503
    assert payload["status"] == "degraded"
    assert payload["database"]["status"] == "unavailable"
    assert payload["database"]["connected"] is False
    assert payload["pgvector"]["installed"] is False
    pgvector_mock.assert_not_awaited()
