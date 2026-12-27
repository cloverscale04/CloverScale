# Architecture — CloverScale AI Receptionist (Backend Foundation)

## Scope

This document describes the **currently implemented** backend foundation in `ai-receptionist/backend/`. Future layers (PostgreSQL, Alembic migrations, RAG ingestion/retrieval, LangGraph orchestration, and real-time voice transport) have reserved package directories but are not wired in yet.

## High-Level Request Flow

```text
Client / Browser
      │
      ▼
Uvicorn ASGI Server
      │
      ▼
FastAPI App (app/main.py — create_app())
  ├── Lifespan hook ──► configure_logging(settings.log_level)
  ├── Exception handlers (app/core/exceptions.py)
  │     ├── StarletteHTTPException   ──► {"error": {"code": "HTTP_xxx", ...}}
  │     ├── RequestValidationError   ──► {"error": {"code": "VALIDATION_ERROR", ...}}
  │     └── Unhandled Exception      ──► logged + generic 500 envelope
  ├── GET /  (RootResponse)
  └── api_router (app/api/router.py, prefix=settings.api_v1_prefix)
        └── health.router (app/api/routes/health.py)
              └── GET /health (HealthResponse)
```

## Module Responsibilities

| Module | Responsibility |
| --- | --- |
| `app/main.py` | Application factory (`create_app()`), lifespan startup/shutdown logging, OpenAPI metadata, global router mount, and root `GET /` endpoint. Keeps business logic out of the entrypoint. |
| `app/core/config.py` | Central `Settings` class powered by `pydantic-settings`. Loads `ai-receptionist/.env` using `Path(__file__).resolve().parents[3]`, normalizes `api_v1_prefix` and `log_level`, and exposes a cached `get_settings()` plus `settings`. |
| `app/core/logging.py` | Idempotent standard-library logging configuration (`stdout`, timestamped format, configurable level). |
| `app/core/exceptions.py` | Registers global JSON exception handlers so all client-facing errors follow a uniform `{"error": {"code", "message", "details?"}}` contract. |
| `app/api/router.py` | Aggregates versioned API sub-routers under a single `api_router` object so new domains plug in cleanly without editing `main.py`. |
| `app/api/routes/health.py` | Defines `GET /health` with a typed `HealthResponse` model sourcing `service`, `environment`, and `version` dynamically from `settings`. |

## Reserved Directories (Not Yet Implemented)

- `app/database/` — SQLAlchemy engine/session setup and Alembic migrations (PostgreSQL)
- `app/models/` — ORM models
- `app/services/` — Domain/business logic services
- `app/rag/` — Knowledge-base ingestion, chunking, embeddings, and retrieval
- `app/agents/` — LangGraph agent graphs and state definitions
- `app/tools/` — Callable tools (e.g., lead capture, booking, FAQ lookup)
- `app/voice/` — Real-time voice streaming integration
- `knowledge-base/` — Source documents for `company`, `faq`, `policies`, `sales`, and `services`

## Configuration & Secrets Hygiene

- Local secrets belong in `ai-receptionist/.env`, which is explicitly ignored by `ai-receptionist/.gitignore`.
- Non-secret defaults and variable names are documented in `ai-receptionist/.env.example`, which is explicitly unignored via `!.env.example`.
- No secrets or credentials are hardcoded in Python source files.

## Testing & Code Quality

- `backend/pyproject.toml` centralizes **Pytest** (`testpaths = ["tests"]`, `pythonpath = ["."]`, `asyncio_mode = "auto"`) and **Ruff** (`target-version = "py312"`, `select = ["E", "F", "I", "UP"]`).
- Automated tests use FastAPI's `TestClient` against `app.main:app`:
  - `backend/tests/test_root.py` — root status, metadata payload, and 404 error envelope
  - `backend/tests/test_health.py` — health status, healthy flag, and settings-driven fields
