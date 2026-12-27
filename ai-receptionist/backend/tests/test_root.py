from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app

client = TestClient(app)


def test_root_returns_ok() -> None:
    response = client.get("/")
    assert response.status_code == 200


def test_root_returns_expected_application_info() -> None:
    response = client.get("/")
    payload = response.json()

    assert payload["message"] == f"Welcome to {settings.app_name} API"
    assert payload["service"] == settings.app_name
    assert payload["version"] == settings.app_version
    assert payload["environment"] == settings.app_env
    assert payload["status"] == "running"
    assert payload["docs"] == "/docs"


def test_unknown_route_returns_consistent_error_payload() -> None:
    response = client.get("/does-not-exist")
    payload = response.json()

    assert response.status_code == 404
    assert payload["error"]["code"] == "HTTP_404"
    assert isinstance(payload["error"]["message"], str)
