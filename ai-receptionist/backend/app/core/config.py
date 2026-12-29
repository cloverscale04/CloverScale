from functools import lru_cache
from pathlib import Path
from typing import Literal
from urllib.parse import urlparse

from pydantic import Field, SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import make_url

PROJECT_ROOT = Path(__file__).resolve().parents[3]
LogLevel = Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"]
_LOCAL_DB_HOSTS = {"localhost", "127.0.0.1", "::1"}
DEFAULT_CORS_ORIGINS = (
    "https://cloverscale.in,"
    "https://www.cloverscale.in,"
    "http://localhost:3000,"
    "http://127.0.0.1:3000"
)


def parse_csv_items(raw: str) -> list[str]:
    """Split a comma-separated environment string into trimmed non-empty items."""
    return [item.strip() for item in raw.split(",") if item.strip()]


def normalize_cors_origin(origin: str) -> str:
    """Validate and normalize an exact HTTP/HTTPS CORS origin (no wildcards)."""
    cleaned = origin.strip().rstrip("/")
    if not cleaned:
        raise ValueError("CORS origin cannot be empty.")
    if "*" in cleaned:
        raise ValueError("Wildcard CORS origins are not allowed.")

    parsed = urlparse(cleaned)
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise ValueError(f"Invalid CORS origin: {cleaned!r}")
    if parsed.path not in {"", "/"} or parsed.query or parsed.fragment:
        raise ValueError(
            "CORS origins must contain only scheme, host, and optional port."
        )
    return f"{parsed.scheme}://{parsed.netloc}"


def normalize_database_url(raw_url: str, *, require_ssl: bool = True) -> str:
    """Normalize a PostgreSQL URL for SQLAlchemy + Psycopg 3 async usage."""
    cleaned = raw_url.strip()
    if not cleaned:
        raise ValueError("Database URL is empty.")

    url = make_url(cleaned)
    if url.drivername in {"postgres", "postgresql"}:
        url = url.set(drivername="postgresql+psycopg")

    host = (url.host or "").lower()
    if require_ssl and host not in _LOCAL_DB_HOSTS and "sslmode" not in url.query:
        url = url.update_query_dict({"sslmode": "require"})

    return url.render_as_string(hide_password=False)


class Settings(BaseSettings):
    """Central application configuration loaded from environment variables and .env."""

    app_name: str = "CloverScale AI Receptionist"
    app_env: str = "development"
    app_version: str = "0.1.0"
    api_v1_prefix: str = "/api/v1"
    log_level: LogLevel = "INFO"

    # Exact comma-separated allowed browser origins (no wildcards).
    cors_allowed_origins: str = DEFAULT_CORS_ORIGINS

    # Single-process in-memory rate limiting for POST /api/v1/leads.
    lead_rate_limit_max_requests: int = Field(default=5, ge=1)
    lead_rate_limit_window_seconds: int = Field(default=600, ge=1)
    lead_rate_limit_max_keys: int = Field(default=10_000, ge=1)

    # Exact comma-separated reverse proxy IPs allowed to supply X-Forwarded-For.
    # Leave empty unless running behind a known trusted reverse proxy.
    trusted_proxy_ips: str = ""

    # Neon PostgreSQL connections (pooled for runtime, direct/unpooled for Alembic).
    database_url: SecretStr | None = None
    database_url_unpooled: SecretStr | None = None

    # Server-to-server token for Next.js -> FastAPI /api/internal/* calls.
    backend_service_token: SecretStr | None = None

    # Conservative pool defaults suited for Neon serverless PostgreSQL.
    db_pool_size: int = 5
    db_max_overflow: int = 5
    db_pool_timeout: int = 30
    db_pool_recycle: int = 300
    db_connect_timeout: int = 10
    db_ssl_require: bool = True
    db_echo: bool = False

    model_config = SettingsConfigDict(
        env_file=PROJECT_ROOT / ".env",
        env_file_encoding="utf-8-sig",
        case_sensitive=False,
        extra="ignore",
    )

    @field_validator("api_v1_prefix")
    @classmethod
    def normalize_api_prefix(cls, value: str) -> str:
        prefix = value.strip()
        if not prefix:
            return "/api/v1"
        if not prefix.startswith("/"):
            prefix = f"/{prefix}"
        return prefix.rstrip("/") or "/"

    @field_validator("log_level", mode="before")
    @classmethod
    def normalize_log_level(cls, value: str) -> str:
        if isinstance(value, str):
            return value.strip().upper()
        return value

    @field_validator("cors_allowed_origins")
    @classmethod
    def validate_cors_origins(cls, value: str) -> str:
        origins = parse_csv_items(value)
        if not origins:
            return ""
        normalized: list[str] = []
        seen: set[str] = set()
        for item in origins:
            origin = normalize_cors_origin(item)
            if origin not in seen:
                seen.add(origin)
                normalized.append(origin)
        return ",".join(normalized)

    @field_validator(
        "database_url",
        "database_url_unpooled",
        "backend_service_token",
        mode="before",
    )
    @classmethod
    def blank_url_to_none(cls, value: str | SecretStr | None) -> str | SecretStr | None:
        if isinstance(value, str) and not value.strip():
            return None
        return value

    @property
    def cors_origins_list(self) -> list[str]:
        return parse_csv_items(self.cors_allowed_origins)

    @property
    def trusted_proxy_ip_set(self) -> frozenset[str]:
        return frozenset(parse_csv_items(self.trusted_proxy_ips))

    @property
    def is_database_configured(self) -> bool:
        return bool(self.database_url and self.database_url.get_secret_value().strip())

    @property
    def is_migration_database_configured(self) -> bool:
        return bool(
            self.database_url_unpooled
            and self.database_url_unpooled.get_secret_value().strip()
        )

    @property
    def sqlalchemy_database_uri(self) -> str:
        """Return the normalized pooled async database URI for runtime use."""
        if not self.database_url:
            raise ValueError("DATABASE_URL is not configured.")
        return normalize_database_url(
            self.database_url.get_secret_value(),
            require_ssl=self.db_ssl_require,
        )

    @property
    def sqlalchemy_migration_uri(self) -> str:
        """Return the normalized direct (unpooled) URI for Alembic migrations."""
        if not self.database_url_unpooled:
            raise ValueError("DATABASE_URL_UNPOOLED is not configured.")
        return normalize_database_url(
            self.database_url_unpooled.get_secret_value(),
            require_ssl=self.db_ssl_require,
        )


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return a cached Settings instance."""
    return Settings()


settings = get_settings()
