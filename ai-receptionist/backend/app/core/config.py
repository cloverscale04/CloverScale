from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import make_url

PROJECT_ROOT = Path(__file__).resolve().parents[3]
LogLevel = Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"]
_LOCAL_DB_HOSTS = {"localhost", "127.0.0.1", "::1"}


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

    # Neon PostgreSQL connections (pooled for runtime, direct/unpooled for Alembic).
    database_url: SecretStr | None = None
    database_url_unpooled: SecretStr | None = None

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

    @field_validator("database_url", "database_url_unpooled", mode="before")
    @classmethod
    def blank_url_to_none(cls, value: str | SecretStr | None) -> str | SecretStr | None:
        if isinstance(value, str) and not value.strip():
            return None
        return value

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
