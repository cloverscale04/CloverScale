import asyncio
import os
import sys
import uuid
from datetime import UTC, datetime
from unittest.mock import AsyncMock, MagicMock

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import delete, select
from sqlalchemy.exc import OperationalError

from app.core.config import get_settings, settings
from app.core.rate_limit import lead_rate_limiter
from app.database import session as db_session
from app.database.session import get_db_session
from app.main import app
from app.models.lead import Lead


def _build_mock_session(*, commit_side_effect: Exception | None = None) -> AsyncMock:
    session = AsyncMock()
    session.add = MagicMock()
    session.rollback = AsyncMock()

    if commit_side_effect is not None:
        session.commit.side_effect = commit_side_effect
    else:
        session.commit = AsyncMock()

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


def _override_session(mock_session: AsyncMock):
    async def _get_session():
        yield mock_session

    app.dependency_overrides[get_db_session] = _get_session


def _valid_payload(**overrides: object) -> dict[str, object]:
    data: dict[str, object] = {
        "full_name": "  Aarav Mehta  ",
        "email": "  AARAV@Example.COM  ",
        "phone": "+91 98765 43210",
        "company": "Acme Studio",
        "service_interest": "Full-Stack Web Development",
        "budget": "$5,000 – $15,000",
        "timeline": "1 – 3 months",
        "referral_source": "Google Search",
        "message": "  We need a custom web platform and AI workflow automation.  ",
    }
    data.update(overrides)
    return data


@pytest.fixture(autouse=True)
def _clear_overrides():
    lead_rate_limiter.reset()
    yield
    lead_rate_limiter.reset()
    app.dependency_overrides.clear()


def test_create_lead_valid_submission() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(f"{settings.api_v1_prefix}/leads", json=_valid_payload())

    assert response.status_code == 201
    body = response.json()
    assert set(body.keys()) == {"id", "status", "created_at"}
    assert uuid.UUID(body["id"])
    assert body["status"] == "new"
    assert body["created_at"]

    mock_session.add.assert_called_once()
    added_lead: Lead = mock_session.add.call_args.args[0]
    assert added_lead.full_name == "Aarav Mehta"
    assert added_lead.email == "aarav@example.com"
    assert added_lead.phone == "+91 98765 43210"
    assert added_lead.company == "Acme Studio"
    assert added_lead.service_interest == "Full-Stack Web Development"
    assert added_lead.budget == "$5,000 – $15,000"
    assert added_lead.timeline == "1 – 3 months"
    assert added_lead.referral_source == "Google Search"
    assert (
        added_lead.message
        == "We need a custom web platform and AI workflow automation."
    )
    assert added_lead.status == "new"
    assert added_lead.source == "website"

    mock_session.commit.assert_awaited_once()
    mock_session.refresh.assert_awaited_once_with(added_lead)


def test_create_lead_with_only_required_fields() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    payload = {
        "full_name": "Priya Sharma",
        "email": "priya@example.com",
        "message": "Interested in building a custom Shopify storefront.",
    }

    with TestClient(app) as client:
        response = client.post(f"{settings.api_v1_prefix}/leads", json=payload)

    assert response.status_code == 201
    added_lead: Lead = mock_session.add.call_args.args[0]
    assert added_lead.phone is None
    assert added_lead.company is None
    assert added_lead.service_interest is None
    assert added_lead.budget is None
    assert added_lead.timeline is None
    assert added_lead.referral_source is None
    assert added_lead.status == "new"
    assert added_lead.source == "website"


def test_create_lead_missing_required_fields_returns_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(f"{settings.api_v1_prefix}/leads", json={})

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"
    mock_session.add.assert_not_called()


def test_create_lead_invalid_email_returns_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(email="not-an-email"),
        )

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"
    mock_session.add.assert_not_called()


def test_create_lead_whitespace_name_and_message_return_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        r_name = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(full_name="    "),
        )
        r_msg = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(message="         "),
        )

    assert r_name.status_code == 422
    assert r_msg.status_code == 422
    mock_session.add.assert_not_called()


def test_create_lead_excessively_long_input_returns_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        r_name = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(full_name="A" * 151),
        )
        r_msg = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(message="X" * 5001),
        )

    assert r_name.status_code == 422
    assert r_msg.status_code == 422
    mock_session.add.assert_not_called()


def test_create_lead_invalid_phone_returns_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        r_alpha = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(phone="call-me-maybe"),
        )
        r_short = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(phone="12345"),
        )

    assert r_alpha.status_code == 422
    assert r_short.status_code == 422
    mock_session.add.assert_not_called()


@pytest.mark.parametrize(
    ("extra_field", "extra_value"),
    [
        ("status", "qualified"),
        ("source", "internal-admin"),
        ("id", str(uuid.uuid4())),
        ("created_at", "2020-01-01T00:00:00Z"),
    ],
)
def test_create_lead_rejects_client_controlled_server_fields(
    extra_field: str,
    extra_value: str,
) -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(**{extra_field: extra_value}),
        )

    assert response.status_code == 422
    mock_session.add.assert_not_called()


def test_create_lead_database_error_rolls_back_and_sanitizes_response() -> None:
    secret = "super_secret_db_password"
    mock_session = _build_mock_session(
        commit_side_effect=OperationalError("INSERT", {}, Exception(secret))
    )
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(f"{settings.api_v1_prefix}/leads", json=_valid_payload())

    assert response.status_code == 503
    body = response.json()
    assert body["error"]["code"] == "HTTP_503"
    assert secret not in response.text
    assert "aarav@example.com" not in response.text
    mock_session.rollback.assert_awaited_once()


def test_public_api_does_not_expose_lead_listing_or_retrieval() -> None:
    fake_id = uuid.uuid4()
    with TestClient(app) as client:
        assert client.get(f"{settings.api_v1_prefix}/leads").status_code == 405
        assert (
            client.get(f"{settings.api_v1_prefix}/leads/{fake_id}").status_code == 404
        )
        assert (
            client.delete(f"{settings.api_v1_prefix}/leads/{fake_id}").status_code
            == 404
        )
        assert (
            client.patch(
                f"{settings.api_v1_prefix}/leads/{fake_id}", json={"status": "won"}
            ).status_code
            == 404
        )


def test_create_lead_empty_honeypot_persists_normally() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(website="   "),
        )

    assert response.status_code == 201
    mock_session.add.assert_called_once()
    mock_session.commit.assert_awaited_once()


def test_create_lead_non_empty_honeypot_skips_persistence() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(website="https://spam-bot.example"),
        )

    assert response.status_code == 201
    body = response.json()
    assert set(body.keys()) == {"id", "status", "created_at"}
    assert body["status"] == "new"
    assert uuid.UUID(body["id"])
    assert "website" not in response.text
    assert "spam" not in response.text.lower()
    assert "honeypot" not in response.text.lower()
    mock_session.add.assert_not_called()
    mock_session.commit.assert_not_awaited()


def test_create_lead_honeypot_max_length_returns_422() -> None:
    mock_session = _build_mock_session()
    _override_session(mock_session)

    with TestClient(app) as client:
        response = client.post(
            f"{settings.api_v1_prefix}/leads",
            json=_valid_payload(website="x" * 256),
        )

    assert response.status_code == 422
    mock_session.add.assert_not_called()


def test_openapi_documents_only_post_for_leads() -> None:
    with TestClient(app) as client:
        schema = client.get("/openapi.json").json()

    leads_path = schema["paths"][f"{settings.api_v1_prefix}/leads"]
    assert list(leads_path.keys()) == ["post"]
    assert "429" in leads_path["post"]["responses"]
    assert "Retry-After" in leads_path["post"]["responses"]["429"]["headers"]
    assert f"{settings.api_v1_prefix}/leads/{{lead_id}}" not in schema["paths"]


@pytest.mark.skipif(
    os.getenv("RUN_DB_INTEGRATION_TESTS") != "1",
    reason="Opt-in live Neon integration test (set RUN_DB_INTEGRATION_TESTS=1).",
)
def test_live_lead_persistence_and_cleanup() -> None:
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

    async def _run() -> None:
        cfg = get_settings()
        assert cfg.is_database_configured
        session_factory = db_session.get_session_factory(cfg)
        created_id: uuid.UUID | None = None

        try:
            async with session_factory() as session:
                lead = Lead(
                    full_name="Automated Smoke Test",
                    email="smoke-test@cloverscale.invalid",
                    service_interest="AI Solutions & Workflow Automation",
                    message=(
                        "Automated verification lead; safe to delete immediately."
                    ),
                    status="new",
                    source="website",
                )
                session.add(lead)
                await session.commit()
                await session.refresh(lead)
                created_id = lead.id

            async with session_factory() as verify_session:
                row = (
                    await verify_session.execute(
                        select(Lead).where(Lead.id == created_id)
                    )
                ).scalar_one()
                assert row.status == "new"
                assert row.source == "website"
                assert row.email == "smoke-test@cloverscale.invalid"
        finally:
            if created_id is not None:
                async with session_factory() as cleanup_session:
                    await cleanup_session.execute(
                        delete(Lead).where(Lead.id == created_id)
                    )
                    await cleanup_session.commit()
            await db_session.dispose_engine()

    asyncio.run(_run())
