# Architecture & Implementation Decisions

## ADR-001: Keep Backend Isolated in `ai-receptionist/`

- **Decision:** Keep the Python AI receptionist backend self-contained inside `CloverScale/ai-receptionist/` with its own `.venv`, `.gitignore`, `.env`, `pyproject.toml`, `docs/`, and `tests/`.

## ADR-002: Application Factory (`create_app`) + Module-Level `app`

- **Decision:** Implement `create_app()` in `app/main.py` and expose `app = create_app()`.

## ADR-003: Centralized Pydantic Settings Anchored to Project Root

- **Decision:** Load `PROJECT_ROOT / ".env"` with `utf-8-sig` encoding in `app/core/config.py`, mask DB URLs with `SecretStr`, and expose a cached `get_settings()`.

## ADR-004: Modular `api_router` Aggregator

- **Decision:** Maintain `app/api/router.py` as the single router aggregator mounted at `settings.api_v1_prefix`.

## ADR-005: Consistent Error Envelope

- **Decision:** Register handlers in `app/core/exceptions.py` returning `{"error": {"code", "message", "details?"}}`. Unexpected `500` errors return a generic message without leaking tracebacks.

## ADR-006: Standard-Library Logging + Minimal Ruff Baseline

- **Decision:** Use Python's built-in `logging` module and a focused Ruff ruleset (`E`, `F`, `I`, `UP`) in `backend/pyproject.toml`.

## ADR-007: Reuse Existing `app/database/` Package

- **Decision:** Implement the SQLAlchemy layer inside `app/database/` rather than creating a duplicate `app/db/` package.

## ADR-008: SQLAlchemy 2 Async + Psycopg 3 with Lazy Singleton Engine

- **Decision:** Use `postgresql+psycopg://` (`sqlalchemy[asyncio]` / `greenlet`), lazy singleton `AsyncEngine`, `pool_pre_ping=True`, conservative pool sizing, and `prepare_threshold=None` on `-pooler` hosts. Dispose cleanly on FastAPI shutdown.

## ADR-009: Separate Pooled Runtime URL from Direct Alembic URL

- **Decision:** Runtime uses `DATABASE_URL` (pooled); Alembic strictly requires `DATABASE_URL_UNPOOLED` (direct) with `pool.NullPool` and `WindowsSelectorEventLoopPolicy` on Windows. `alembic.ini` keeps `sqlalchemy.url` blank.

## ADR-010: Read-Only `pgvector` Verification

- **Decision:** Verify `pgvector` via read-only `pg_extension` query on `GET /api/v1/health/db`; never run `CREATE EXTENSION` on startup.

## ADR-011: Keep Unit Tests Offline; Gate Live Neon Tests

- **Decision:** Mock DB interactions in unit tests; gate live Neon checks behind `RUN_DB_INTEGRATION_TESTS=1`.

## ADR-012: Flexible `leads` Schema Without Unique Email Constraint

- **Context:** Customers may submit multiple inquiries over time, and CloverScale's Next.js contact form (`src/components/forms/ContactForm.tsx`) captures optional `company`, `budget`, `timeline`, and `referralSource` fields alongside service interests.
- **Decision:** Allow duplicate emails (non-unique index on `email`), store `service_interest` as flexible `VARCHAR(500)` rather than a restrictive enum, and include nullable `budget`, `timeline`, and `referral_source` columns so website submissions map cleanly without over-engineering.

## ADR-013: Write-Only Public Leads Endpoint Until Auth Exists

- **Context:** `POST /api/v1/leads` is an unauthenticated public endpoint receiving untrusted input and sensitive contact details.
- **Decision:** Enforce `extra="forbid"` to reject client-supplied `status`, `source`, `id`, or timestamps; return only `{ id, status, created_at }`; never log customer PII; and expose **no** public `GET`, `PATCH`, `PUT`, or `DELETE` lead routes until admin authentication and authorization are implemented.

## ADR-014: Defer Rate Limiting, Anti-Spam, and Make.com Webhooks

- **Context:** Avoiding Redis, CAPTCHA providers, or paid dependencies during this backend phase keeps architecture simple and verifiable.
- **Decision:** Ship strict schema validation and parameterized inserts now; track rate limiting, anti-spam protection, CORS configuration, and Make.com webhook triggers as dedicated follow-up tasks before public production launch.
