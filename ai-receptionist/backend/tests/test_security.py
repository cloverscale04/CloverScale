import uuid
from datetime import UTC, datetime
from unittest.mock import AsyncMock, MagicMock

import pytest
from fastapi.testclient import TestClient

from app.core.config import Settings, normalize_cors_origin, settings
from app.core.rate_limit import (
    InMemoryRateLimiter,
    lead_rate_limiter,
    resolve_client_ip,
)
from app.database.health import DatabaseHealthStatus
from app.database.session import get_db_session
from app.main import app, create_app
from app.models.lead import Lead


class _FakeClock:
    def __init__(self, start: float = 100.0) -> None:
        self.now = start

    def __call__(self) -> float:
        return self.now

    def advance(self, seconds: float) -> None:
        self.now += seconds


def _mock_lead_session() -> AsyncMock:
    session = AsyncMock()
    session.add = MagicMock()
    session.commit = AsyncMock()
    session.rollback = AsyncMock()

    async def _refresh(obj: Lead) -> None:
        if obj.id is None:
            obj.id = uuid.uuid4()
        now = datetime.now(UTC)
        if obj.created_at is None:
            obj.created_at = now
        if obj.updated_at is None:
            obj.updated_at = now

    session.refresh = AsyncMock(side_effect=_refresh)
    return session


def _valid_lead_payload() -> dict[str, object]:
    return {
        "full_name": "Aarav Mehta",
        "email": "aarav@example.com",
        "message": "Interested in building an AI receptionist workflow.",
    }


@pytest.fixture(autouse=True)
def _reset_limiter_and_overrides():
    lead_rate_limiter.reset()
    yield
    lead_rate_limiter.reset()
    app.dependency_overrides.clear()


@pytest.mark.parametrize(
    "origin",
    [
        "https://cloverscale.in",
        "https://www.cloverscale.in",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
)
def test_cors_allows_approved_origins_without_credentials(origin: str) -> None:
    with TestClient(app) as client:
        response = client.get("/", headers={"Origin": origin})

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == origin
    assert response.headers.get("access-control-allow-origin") != "*"
    assert response.headers.get("access-control-allow-credentials") is None
    assert "Retry-After" in (
        response.headers.get("access-control-expose-headers") or ""
    )


def test_cors_rejects_disallowed_and_wildcard_vercel_origins() -> None:
    with TestClient(app) as client:
        evil = client.get("/", headers={"Origin": "https://evil.example"})
        preview = client.get("/", headers={"Origin": "https://random.vercel.app"})

    assert "access-control-allow-origin" not in evil.headers
    assert "access-control-allow-origin" not in preview.headers


def test_cors_options_preflight_for_leads() -> None:
    origin = "https://cloverscale.in"
    with TestClient(app) as client:
        response = client.options(
            f"{settings.api_v1_prefix}/leads",
            headers={
                "Origin": origin,
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "Content-Type, Authorization",
            },
        )

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == origin
    assert response.headers.get("access-control-allow-credentials") is None
    allowed_methods = response.headers.get("access-control-allow-methods") or ""
    assert "POST" in allowed_methods
    assert "GET" in allowed_methods
    assert "OPTIONS" in allowed_methods


def test_cors_settings_reject_wildcards_and_support_exact_env_origins() -> None:
    with pytest.raises(ValueError, match="Wildcard"):
        normalize_cors_origin("*")

    with pytest.raises(ValueError, match="Wildcard"):
        normalize_cors_origin("https://*.vercel.app")

    cfg = Settings(
        _env_file=None,
        cors_allowed_origins=(
            "https://cloverscale.in, https://preview-123.vercel.app/,"
            "https://cloverscale.in"
        ),
    )
    assert cfg.cors_origins_list == [
        "https://cloverscale.in",
        "https://preview-123.vercel.app",
    ]

    custom_app = create_app(app_settings=cfg)
    with TestClient(custom_app) as client:
        allowed = client.get("/", headers={"Origin": "https://preview-123.vercel.app"})
        denied = client.get("/", headers={"Origin": "https://other.vercel.app"})
    assert (
        allowed.headers.get("access-control-allow-origin")
        == "https://preview-123.vercel.app"
    )
    assert "access-control-allow-origin" not in denied.headers


async def test_rate_limiter_enforces_window_retry_after_and_cleanup() -> None:
    clock = _FakeClock()
    limiter = InMemoryRateLimiter(clock=clock, sweep_interval=2)

    for _ in range(5):
        allowed, retry_after = await limiter.check(
            "client-a",
            max_requests=5,
            window_seconds=600,
        )
        assert allowed is True
        assert retry_after == 0

    allowed, retry_after = await limiter.check(
        "client-a",
        max_requests=5,
        window_seconds=600,
    )
    assert allowed is False
    assert 1 <= retry_after <= 600

    # Advance past window: expired entry permits requests again and is swept.
    clock.advance(601)
    allowed_after, retry_after_reset = await limiter.check(
        "client-b",
        max_requests=5,
        window_seconds=600,
    )
    assert allowed_after is True
    assert retry_after_reset == 0
    # Op #8 triggers periodic sweep (sweep_interval=2), evicting expired 'client-a'.
    allowed_b_second, _ = await limiter.check(
        "client-b",
        max_requests=5,
        window_seconds=600,
    )
    assert allowed_b_second is True
    assert limiter.tracked_keys == 1

    allowed_a_again, _ = await limiter.check(
        "client-a",
        max_requests=5,
        window_seconds=600,
    )
    assert allowed_a_again is True


async def test_rate_limiter_bounds_memory_with_max_keys() -> None:
    clock = _FakeClock()
    limiter = InMemoryRateLimiter(clock=clock, sweep_interval=1000)

    for idx in range(25):
        clock.advance(1)
        allowed, _ = await limiter.check(
            f"client-{idx}",
            max_requests=5,
            window_seconds=600,
            max_keys=10,
        )
        assert allowed is True

    assert limiter.tracked_keys <= 10


def test_resolve_client_ip_does_not_trust_spoofed_forwarded_for() -> None:
    untrusted_req = MagicMock()
    untrusted_req.client.host = "203.0.113.10"
    untrusted_req.headers = {"x-forwarded-for": "198.51.100.99"}

    assert resolve_client_ip(untrusted_req, frozenset()) == "203.0.113.10"
    assert resolve_client_ip(untrusted_req, frozenset({"10.0.0.1"})) == "203.0.113.10"

    trusted_req = MagicMock()
    trusted_req.client.host = "10.0.0.1"
    trusted_req.headers = {"x-forwarded-for": "198.51.100.5, 198.51.100.9, 10.0.0.1"}
    assert resolve_client_ip(trusted_req, frozenset({"10.0.0.1"})) == "198.51.100.9"


def test_leads_endpoint_rate_limit_returns_429_and_retry_after(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    mock_session = _mock_lead_session()

    async def _get_session():
        yield mock_session

    app.dependency_overrides[get_db_session] = _get_session
    monkeypatch.setattr(
        "app.api.routes.health.check_database_health",
        AsyncMock(
            return_value=DatabaseHealthStatus(
                status="connected",
                connected=True,
                latency_ms=3.0,
            )
        ),
    )

    with TestClient(app) as client:
        for _ in range(settings.lead_rate_limit_max_requests):
            res = client.post(
                f"{settings.api_v1_prefix}/leads",
                json=_valid_lead_payload(),
                headers={"Origin": "https://cloverscale.in"},
            )
            assert res.status_code == 201

        blocked = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_lead_payload(),
            headers={"Origin": "https://cloverscale.in"},
        )
        assert blocked.status_code == 429
        assert blocked.json()["error"]["code"] == "HTTP_429"
        retry_after = blocked.headers.get("retry-after")
        assert retry_after is not None and int(retry_after) >= 1
        assert (
            blocked.headers.get("access-control-allow-origin")
            == "https://cloverscale.in"
        )
        assert "Retry-After" in (
            blocked.headers.get("access-control-expose-headers") or ""
        )

        # Health endpoint remains unaffected by lead rate limit.
        health = client.get(f"{settings.api_v1_prefix}/health")
        assert health.status_code == 200

    assert mock_session.add.call_count == settings.lead_rate_limit_max_requests
