# Architecture — CloverScale AI Receptionist

## Scope

This document describes the **currently implemented** FastAPI backend foundation and Neon PostgreSQL + `pgvector` integration in `ai-receptionist/backend/`. Higher-level layers (business ORM models, lead management, RAG pipelines, LangGraph orchestration, LiveKit voice streaming, and frontend integration) remain reserved for future phases.

## High-Level Request & Database Flow

```text
Client / Browser
      │
      ▼
Uvicorn ASGI Server
      │
      ▼
FastAPI App (app/main.py — create_app())
  ├── Lifespan hook
  │     ├── startup:  configure_logging(settings.log_level)
  │     └── shutdown: await dispose_engine()
  ├── Exception handlers (app/core/exceptions.py)
  │     ├── StarletteHTTPException   ──► {"error": {"code": "HTTP_xxx", ...}}
  │     ├── RequestValidationError   ──► {"error": {"code": "VALIDATION_ERROR", ...}}
  │     └── Unhandled Exception      ──► logged + generic 500 envelope
  ├── GET /  (RootResponse)
  └── api_router (app/api/router.py, prefix=settings.api_v1_prefix)
        └── health.router (app/api/routes/health.py)
              ├── GET /health     ──► App health + SELECT 1 status
              └── GET /health/db  ──► SELECT 1 + pg_extension ('vector') check

Async Database Layer (app/database/)
  ├── base.py     ──► SQLAlchemy DeclarativeBase + MetaData naming convention
  ├── session.py  ──► Lazy singleton AsyncEngine (postgresql+psycopg://, pooled URL)
  │                   + async_sessionmaker + get_db_session() + dispose_engine()
  └── health.py   ──► Sanitized SELECT 1 probe + read-only pgvector metadata check

Migrations (backend/alembic/)
  └── env.py      ──► Async Alembic runner using DATABASE_URL_UNPOOLED (NullPool)
                      target_metadata = app.models.Base.metadata
```

## Module Responsibilities

| Module | Responsibility |
| --- | --- |
| `app/main.py` | Application factory (`create_app()`), lifespan logging & engine disposal, OpenAPI metadata, global router mount, and root `GET /`. |
| `app/core/config.py` | Central `Settings` (`pydantic-settings`, `utf-8-sig` encoding) loading `ai-receptionist/.env`. Masks `DATABASE_URL` / `DATABASE_URL_UNPOOLED` via `SecretStr`, normalizes URLs to `postgresql+psycopg://`, and enforces `sslmode=require` on non-local hosts. |
| `app/core/logging.py` | Idempotent standard-library logging configuration (`stdout`, timestamped format). |
| `app/core/exceptions.py` | Uniform JSON error envelope (`{"error": {"code", "message", "details?"}}`). |
| `app/database/base.py` | Shared `Base(DeclarativeBase)` with deterministic constraint naming conventions (`ix`, `uq`, `ck`, `fk`, `pk`). |
| `app/database/session.py` | Lazy singleton `AsyncEngine` with `pool_pre_ping`, conservative pool limits, `connect_timeout`, and automatic `prepare_threshold=None` for PgBouncer `-pooler` hosts. Provides `get_db_session()` (rollback on error) and `dispose_engine()`. |
| `app/database/health.py` | Lightweight `SELECT 1` connectivity probe (returning latency ms and sanitized status) and read-only `pg_extension` check for `vector`. Never exposes credentials or raw exception strings. |
| `app/models/__init__.py` | Re-exports `Base` so future ORM model imports register cleanly onto `Base.metadata` for Alembic autogenerate. |
| `app/api/router.py` | Aggregates versioned sub-routers under `settings.api_v1_prefix`. |
| `app/api/routes/health.py` | Exposes backward-compatible `GET /api/v1/health` (app health + DB status) and `GET /api/v1/health/db` (`200`/`503` readiness probe including `pgvector`). |
| `backend/alembic/env.py` | Async Alembic runner wired to `DATABASE_URL_UNPOOLED` (`NullPool`), `Base.metadata`, and `WindowsSelectorEventLoopPolicy` on Windows. |

## Neon PostgreSQL Branch & Connection Architecture

- **`development` branch:** Target for local development, integration testing, and upcoming schema migrations.
- **`production` branch:** Isolated for production only; never referenced in local `.env`.
- **Runtime (pooled):** `DATABASE_URL` (PgBouncer `-pooler` endpoint) with `prepare_threshold=None` to prevent prepared-statement collisions across pooled transactions.
- **Migrations (direct):** `DATABASE_URL_UNPOOLED` with `pool.NullPool` so DDL runs directly against PostgreSQL.
- **SSL:** Neon URLs require SSL (`sslmode=require&channel_binding=require`). `normalize_database_url()` enforces `sslmode=require` on non-local hosts when absent.
- **`pgvector`:** Already installed (`0.8.7`) on the `development` branch; verified via read-only `pg_extension` query. Never created automatically at startup.

## Security & Secrets Hygiene

- `.env` and `.venv/` are git-ignored; `.env.example` contains placeholders only.
- `DATABASE_URL` and `DATABASE_URL_UNPOOLED` are typed as `SecretStr` so credentials do not leak via `repr(settings)` or validation errors.
- Database health handlers log only exception class names (`type(exc).__name__`) and return generic client-safe messages.
- `alembic.ini` leaves `sqlalchemy.url` intentionally blank.

## Reserved Directories (Not Yet Implemented)

- `app/services/`, `app/rag/`, `app/agents/`, `app/tools/`, `app/voice/`, `knowledge-base/`, `scripts/`.

## Testing & Code Quality

- `backend/pyproject.toml` configures Pytest (`testpaths = ["tests"]`, `pythonpath = ["."]`, `asyncio_mode = "auto"`) and Ruff (`target-version = "py312"`, `E`, `F`, `I`, `UP`).
- Automated unit tests are fully mocked and run offline with zero Neon dependency.
- Live Neon connectivity + `pgvector` checks are opt-in via `RUN_DB_INTEGRATION_TESTS=1`.
