# Architecture — CloverScale AI Receptionist

## Scope

This document describes the **currently implemented** FastAPI backend foundation, Neon PostgreSQL + `pgvector` integration, and Lead Management API (`POST /api/v1/leads`). Lead admin/CRUD, authentication, rate limiting, Make.com automation, RAG pipelines, LangGraph workflows, LiveKit voice transport, and frontend wiring are future phases.

## High-Level Request & Data Flow

```text
Client / CloverScale Website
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
        ├── health.router (app/api/routes/health.py)
        │     ├── GET /health     ──► App health + SELECT 1 status
        │     └── GET /health/db  ──► SELECT 1 + pg_extension ('vector') check
        └── leads.router (app/api/routes/leads.py)
              └── POST /leads     ──► LeadCreateRequest validation
                                  ──► Lead ORM insert (status="new", source="website")
                                  ──► 201 Created { id, status, created_at }
```

## Leads Schema (`leads` table)

Created by Alembic revision `261d68c7e6fe` (`create leads table`) on Neon `development` (`br-round-thunder-bslg3wlu`):

| Column | Type | Nullable | Default / Index |
| --- | --- | --- | --- |
| `id` | `UUID` | No | PK (`pk_leads`), Python `uuid.uuid4` |
| `full_name` | `VARCHAR(150)` | No | — |
| `email` | `VARCHAR(254)` | No | Indexed (`ix_leads_email`), **non-unique** |
| `phone` | `VARCHAR(32)` | Yes | International format allowed (7–20 digits) |
| `company` | `VARCHAR(150)` | Yes | — |
| `service_interest` | `VARCHAR(500)` | Yes | Flexible string (single or multi-service) |
| `budget` | `VARCHAR(64)` | Yes | Aligned with Next.js contact form |
| `timeline` | `VARCHAR(64)` | Yes | Aligned with Next.js contact form |
| `referral_source` | `VARCHAR(100)` | Yes | Aligned with Next.js contact form |
| `message` | `TEXT` | No | Max `5000` chars enforced at API layer |
| `status` | `VARCHAR(32)` | No | Server default `'new'`, indexed (`ix_leads_status`) |
| `source` | `VARCHAR(50)` | No | Server default `'website'`, indexed (`ix_leads_source`) |
| `created_at` | `TIMESTAMPTZ` | No | Server default `now()`, indexed (`ix_leads_created_at`) |
| `updated_at` | `TIMESTAMPTZ` | No | Server default `now()`, `onupdate=func.now()` |

## Module Responsibilities

| Module | Responsibility |
| --- | --- |
| `app/main.py` | Application factory (`create_app()`), lifespan logging & engine disposal, OpenAPI metadata, router mount, and root `GET /`. |
| `app/core/config.py` | Central `Settings` (`pydantic-settings`, `utf-8-sig`) loading `ai-receptionist/.env`, `SecretStr` URL masking, URL normalization, and SSL enforcement. |
| `app/core/logging.py` | Idempotent standard-library logging configuration. |
| `app/core/exceptions.py` | Uniform JSON error envelope. |
| `app/database/base.py` | Shared `Base(DeclarativeBase)` with deterministic constraint naming conventions. |
| `app/database/session.py` | Lazy singleton `AsyncEngine` (`prepare_threshold=None` for PgBouncer `-pooler` hosts), `get_db_session()`, and `dispose_engine()`. |
| `app/database/health.py` | Sanitized `SELECT 1` probe and read-only `pg_extension` check for `vector`. |
| `app/models/lead.py` | `Lead` ORM model mapped to `leads`. |
| `app/models/__init__.py` | Imports `Base` and `Lead` so Alembic autogenerate discovers all tables. |
| `app/schemas/lead.py` | `LeadCreateRequest` (`extra="forbid"`, `EmailStr`, whitespace trimming, phone check) and minimal `LeadCreateResponse`. |
| `app/api/routes/leads.py` | Public `POST /api/v1/leads` endpoint with server-assigned defaults, rollback on DB failure, and zero PII logging. |
| `backend/alembic/env.py` | Async Alembic runner over `DATABASE_URL_UNPOOLED` (`NullPool`, `WindowsSelectorEventLoopPolicy` on Windows). |

## Security & Privacy Model

- **Write-only public surface:** Only `POST /api/v1/leads` is exposed. No `GET`, `PATCH`, `PUT`, or `DELETE` routes exist until authentication/authorization is added.
- **Strict input boundary:** `extra="forbid"` rejects client-supplied `status`, `source`, `id`, `created_at`, or `updated_at`. All DB queries use SQLAlchemy parameterized operations.
- **Minimal response & zero PII logs:** Response returns only `{ id, status, created_at }`. Error logs record only exception class names (`type(exc).__name__`).
- **Known future hardening:** Rate limiting, anti-spam/bot protection, CORS allow-listing for the website domain, and authentication for admin CRM routes.
