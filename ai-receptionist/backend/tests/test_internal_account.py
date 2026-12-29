import uuid
from datetime import UTC, datetime
from unittest.mock import AsyncMock, MagicMock

import pytest
from fastapi.testclient import TestClient
from pydantic import SecretStr

from app.core.config import settings
from app.database.session import get_db_session
from app.main import app
from app.models.account import AccountUser, Notification, Project, ProjectAssignment

TEST_TOKEN = "test-internal-service-token-123"


def _make_user(
    *,
    email: str = "client@example.com",
    name: str = "Test Client",
    role: str = "client",
    google_sub: str = "sub-123",
) -> AccountUser:
    now = datetime.now(UTC)
    return AccountUser(
        id=uuid.uuid4(),
        google_sub=google_sub,
        provider="google",
        email=email,
        email_verified=True,
        name=name,
        image="https://lh3.googleusercontent.com/a/avatar",
        phone=None,
        role=role,
        created_at=now,
        updated_at=now,
    )


def _mock_result(scalar=None, scalars_list=None):
    res = MagicMock()
    res.scalar_one_or_none.return_value = scalar
    if scalars_list is not None:
        unique_mock = MagicMock()
        unique_mock.all.return_value = scalars_list
        scalars_mock = MagicMock()
        scalars_mock.all.return_value = scalars_list
        scalars_mock.unique.return_value = unique_mock
        res.scalars.return_value = scalars_mock
    return res


def _build_session(*execute_results):
    session = AsyncMock()
    session.add = MagicMock()
    session.commit = AsyncMock()
    session.rollback = AsyncMock()
    session.execute = AsyncMock(side_effect=list(execute_results))

    async def _refresh(obj):
        if getattr(obj, "id", None) is None:
            obj.id = uuid.uuid4()
        now = datetime.now(UTC)
        if getattr(obj, "created_at", None) is None:
            obj.created_at = now
        if getattr(obj, "updated_at", None) is None:
            obj.updated_at = now

    session.refresh = AsyncMock(side_effect=_refresh)
    return session


def _override_db(session: AsyncMock):
    async def _dep():
        yield session

    app.dependency_overrides[get_db_session] = _dep


@pytest.fixture(autouse=True)
def _setup_token_and_cleanup(monkeypatch):
    monkeypatch.setattr(settings, "backend_service_token", SecretStr(TEST_TOKEN))
    yield
    app.dependency_overrides.clear()


def _headers(token: str = TEST_TOKEN) -> dict[str, str]:
    return {"Authorization": f"Bearer {token}"}


def test_invalid_or_missing_service_token_rejected() -> None:
    with TestClient(app) as client:
        r1 = client.get("/api/internal/notifications?userId=123")
        r2 = client.get(
            "/api/internal/notifications?userId=123",
            headers=_headers("wrong-token"),
        )

    assert r1.status_code == 401
    assert r2.status_code == 401


def test_unconfigured_service_token_returns_503(monkeypatch) -> None:
    monkeypatch.setattr(settings, "backend_service_token", None)
    with TestClient(app) as client:
        r = client.get(
            "/api/internal/notifications?userId=123",
            headers=_headers(),
        )
    assert r.status_code == 503


def test_new_google_user_registration_defaults_to_client() -> None:
    session = _build_session(_mock_result(scalar=None))
    _override_db(session)

    with TestClient(app) as client:
        r = client.post(
            "/api/internal/users/oauth-upsert",
            headers=_headers(),
            json={
                "email": "NewUser@Example.COM",
                "name": "New User",
                "image": "https://lh3.googleusercontent.com/a/new",
                "provider": "google",
                "providerAccountId": "google-sub-999",
            },
        )

    assert r.status_code == 200
    body = r.json()
    assert uuid.UUID(body["id"])
    assert body["role"] == "client"
    added: AccountUser = session.add.call_args.args[0]
    assert added.email == "newuser@example.com"
    assert added.role == "client"


def test_new_google_user_cannot_escalate_to_super_admin() -> None:
    session = _build_session()
    _override_db(session)
    with TestClient(app) as client:
        r = client.post(
            "/api/internal/users/oauth-upsert",
            headers=_headers(),
            json={
                "email": "attacker@example.com",
                "provider": "google",
                "providerAccountId": "google-sub-bad",
                "defaultRole": "super_admin",
            },
        )
    assert r.status_code == 422


def test_existing_user_login_preserves_db_role() -> None:
    existing = _make_user(
        email="founder@cloverscale.in",
        name="Founder",
        role="super_admin",
        google_sub="google-sub-admin",
    )
    session = _build_session(_mock_result(scalar=existing))
    _override_db(session)

    with TestClient(app) as client:
        r = client.post(
            "/api/internal/users/oauth-upsert",
            headers=_headers(),
            json={
                "email": "founder@cloverscale.in",
                "name": "Founder Updated",
                "provider": "google",
                "providerAccountId": "google-sub-admin",
            },
        )

    assert r.status_code == 200
    assert r.json() == {"id": str(existing.id), "role": "super_admin"}
    assert existing.name == "Founder Updated"


def test_get_user_profile_rejects_mismatched_identity() -> None:
    session = _build_session(_mock_result(scalar=None))
    _override_db(session)

    with TestClient(app) as client:
        r = client.get(
            f"/api/internal/users/{uuid.uuid4()}?email=wrong@example.com",
            headers=_headers(),
        )
    assert r.status_code == 404


def test_profile_update_persists_and_blocks_role_tampering() -> None:
    user = _make_user(email="client@example.com", name="Old Name", role="client")
    session = _build_session(_mock_result(scalar=user))
    _override_db(session)

    with TestClient(app) as client:
        bad = client.patch(
            f"/api/internal/users/{user.id}/profile",
            headers=_headers(),
            json={"name": "New Name", "role": "super_admin"},
        )
        assert bad.status_code == 422

        ok = client.patch(
            f"/api/internal/users/{user.id}/profile",
            headers=_headers(),
            json={"name": "Updated Client", "phone": "+91 98765 43210"},
        )

    assert ok.status_code == 200
    assert ok.json()["name"] == "Updated Client"
    assert ok.json()["phone"] == "+91 98765 43210"
    assert ok.json()["role"] == "client"


def test_projects_respect_db_role_and_ignore_spoofed_query_role() -> None:
    client_user = _make_user(email="c1@example.com", role="client")
    own_project = Project(
        id=uuid.uuid4(),
        name="Client Storefront",
        category="Shopify & E-commerce",
        status="active",
        summary="Custom theme",
        client_id=client_user.id,
        created_at=datetime.now(UTC),
        updated_at=datetime.now(UTC),
        client=client_user,
        assignments=[],
    )
    session = _build_session(
        _mock_result(scalar=client_user),
        _mock_result(scalars_list=[own_project]),
    )
    _override_db(session)

    with TestClient(app) as client:
        # Even if query tries role=super_admin, backend resolves client from DB
        r = client.get(
            f"/api/internal/projects?userId={client_user.id}&role=super_admin",
            headers=_headers(),
        )

    assert r.status_code == 200
    data = r.json()
    assert len(data) == 1
    assert data[0]["name"] == "Client Storefront"
    assert data[0]["clientName"] is None
    assert data[0]["assignedTeam"] is None


def test_team_member_receives_assigned_projects_with_client_name() -> None:
    team_user = _make_user(email="dev@cloverscale.in", name="Dev", role="team_member")
    client_user = _make_user(email="c2@example.com", name="Acme", role="client")
    assigned_project = Project(
        id=uuid.uuid4(),
        name="Acme App",
        category="App Development",
        status="in_progress",
        summary="Mobile build",
        client_id=client_user.id,
        created_at=datetime.now(UTC),
        updated_at=datetime.now(UTC),
        client=client_user,
        assignments=[
            ProjectAssignment(
                project_id=uuid.uuid4(),
                user_id=team_user.id,
                user=team_user,
            )
        ],
    )
    session = _build_session(
        _mock_result(scalar=team_user),
        _mock_result(scalars_list=[assigned_project]),
    )
    _override_db(session)

    with TestClient(app) as client:
        r = client.get(
            f"/api/internal/projects?userId={team_user.id}&role=team_member",
            headers=_headers(),
        )

    assert r.status_code == 200
    data = r.json()
    assert data[0]["clientName"] == "Acme"
    assert data[0]["assignedTeam"] is None


def test_unauthorized_role_modification_blocked_with_403() -> None:
    non_admin = _make_user(email="tm@cloverscale.in", role="team_member")
    target = _make_user(email="c3@example.com", role="client")
    session = _build_session(_mock_result(scalar=non_admin))
    _override_db(session)

    with TestClient(app) as client:
        r = client.patch(
            f"/api/internal/admin/users/{target.id}/role?requesterId={non_admin.id}",
            headers=_headers(),
            json={"role": "super_admin"},
        )
    assert r.status_code == 403


def test_super_admin_can_update_user_role() -> None:
    admin = _make_user(email="admin@cloverscale.in", role="super_admin")
    target = _make_user(email="c4@example.com", role="client")
    session = _build_session(
        _mock_result(scalar=admin),
        _mock_result(scalar=target),
    )
    _override_db(session)

    with TestClient(app) as client:
        r = client.patch(
            f"/api/internal/admin/users/{target.id}/role?requesterId={admin.id}",
            headers=_headers(),
            json={"role": "team_member"},
        )
    assert r.status_code == 200
    assert r.json()["role"] == "team_member"


def test_notifications_require_valid_user() -> None:
    user = _make_user(email="n@example.com", role="client")
    notif = Notification(
        id=uuid.uuid4(),
        user_id=user.id,
        title="Welcome",
        message="Workspace ready",
        read=False,
        created_at=datetime.now(UTC),
    )
    session = _build_session(
        _mock_result(scalar=user.id),
        _mock_result(scalars_list=[notif]),
    )
    _override_db(session)

    with TestClient(app) as client:
        r = client.get(
            f"/api/internal/notifications?userId={user.id}",
            headers=_headers(),
        )
    assert r.status_code == 200
    assert r.json()[0]["title"] == "Welcome"
