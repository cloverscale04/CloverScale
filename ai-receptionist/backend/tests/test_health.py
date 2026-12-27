from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app

client = TestClient(app)


def test_health_returns_ok() -> None:
    response = client.get(f"{settings.api_v1_prefix}/health")
    assert response.status_code == 200


def test_health_returns_healthy_status() -> None:
    response = client.get(f"{settings.api_v1_prefix}/health")
    payload = response.json()

    assert payload["status"] == "healthy"


def test_health_returns_app_name_and_environment() -> None:
    response = client.get(f"{settings.api_v1_prefix}/health")
    payload = response.json()

    assert payload["service"] == settings.app_name
    assert payload["environment"] == settings.app_env
    assert payload["version"] == settings.app_version
