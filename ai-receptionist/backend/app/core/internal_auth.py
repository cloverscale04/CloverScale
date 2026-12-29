import hmac

from fastapi import Header, HTTPException, status

from app.core.config import settings


def require_service_token(
    authorization: str | None = Header(default=None),
) -> None:
    """Verify the server-to-server bearer token using constant-time comparison."""
    expected = (
        settings.backend_service_token.get_secret_value().strip()
        if settings.backend_service_token
        else ""
    )
    if not expected:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Internal service authentication is not configured.",
        )

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid authorization header.",
        )

    provided = authorization.removeprefix("Bearer ").strip()
    if not provided or not hmac.compare_digest(provided, expected):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid service token.",
        )
