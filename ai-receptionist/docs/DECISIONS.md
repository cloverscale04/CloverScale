# Architecture & Implementation Decisions

## ADR-001: Keep Backend Isolated in `ai-receptionist/`

- **Context:** The CloverScale Next.js frontend lives at the repository root (`CloverScale/`).
- **Decision:** Keep the Python AI receptionist backend self-contained inside `CloverScale/ai-receptionist/` with its own `.venv`, `.gitignore`, `.env`, `pyproject.toml`, `docs/`, and `tests/`.
- **Consequence:** Zero impact on the frontend build, lint, or dependencies; independent deployment path later.

## ADR-002: Application Factory (`create_app`) + Module-Level `app`

- **Context:** Uvicorn expects an ASGI app object (`app.main:app`), while tests and environments benefit from constructing clean app instances.
- **Decision:** Implement `create_app()` in `app/main.py` and expose `app = create_app()`.
- **Consequence:** Works seamlessly with `uvicorn app.main:app --reload` and enables isolated app creation in tests.

## ADR-003: Centralized Pydantic Settings Anchored to Project Root

- **Context:** Running `uvicorn`, `pytest`, or `alembic` from different working directories can break relative `.env` lookups; Windows editors may also save `.env` with a UTF-8 BOM.
- **Decision:** Compute `PROJECT_ROOT = Path(__file__).resolve().parents[3]` in `app/core/config.py`, read `.env` with `utf-8-sig`, mask DB URLs with `SecretStr`, and expose a cached `get_settings()`.
- **Consequence:** Reliable configuration loading across tools and platforms without leaking secrets in reprs or logs.

## ADR-004: Modular `api_router` Aggregator

- **Context:** Mounting every route router directly in `main.py` scales poorly once RAG, chat, voice, and lead routes are added.
- **Decision:** Maintain `app/api/router.py` as the single aggregator mounted at `settings.api_v1_prefix`.
- **Consequence:** `main.py` stays thin and free of route sprawl or business logic.

## ADR-005: Consistent Error Envelope

- **Context:** FastAPI's default error responses differ across `HTTPException`, validation errors, and unhandled `500` exceptions.
- **Decision:** Register handlers in `app/core/exceptions.py` returning `{"error": {"code", "message", "details?"}}`. Unexpected `500` errors are logged server-side and return a generic message.
- **Consequence:** Predictable error handling for the frontend and voice client without leaking internal stack traces.

## ADR-006: Standard-Library Logging + Minimal Ruff Baseline

- **Context:** External logging libraries or strict lint rulesets add unnecessary friction early on.
- **Decision:** Use Python's built-in `logging` module (configured idempotently via `app/core/logging.py`) and a focused Ruff ruleset (`E`, `F`, `I`, `UP`) in `backend/pyproject.toml`.
- **Consequence:** Clean CI-ready checks and readable logs compatible with Uvicorn and PowerShell.

## ADR-007: Reuse Existing `app/database/` Package

- **Context:** The initial project scaffold already created an empty `backend/app/database/` package.
- **Decision:** Implement the SQLAlchemy layer (`base.py`, `session.py`, `health.py`) inside `app/database/` rather than creating a competing `app/db/` package.
- **Consequence:** Single consistent database module with zero duplicated structure.

## ADR-008: SQLAlchemy 2 Async + Psycopg 3 with Lazy Singleton Engine

- **Context:** Neon serverless PostgreSQL exposes both pooled (PgBouncer) and direct endpoints; importing `app.main` in offline unit tests should never open network sockets.
- **Decision:** Use `postgresql+psycopg://` (requiring `sqlalchemy[asyncio]` / `greenlet`), initialize the shared `AsyncEngine` lazily via `get_engine()`, enable `pool_pre_ping=True`, use conservative pool sizing (`pool_size=5`, `max_overflow=5`, `pool_recycle=300`), and disable server-side prepared statements (`prepare_threshold=None`) on `-pooler` hosts. Dispose the engine cleanly in FastAPI's `lifespan` shutdown.
- **Consequence:** Fast offline tests, PgBouncer transaction-mode safety, resilient scale-to-zero reconnects, and clean shutdown disposal.

## ADR-009: Separate Pooled Runtime URL from Direct Alembic URL

- **Context:** Running DDL migrations through PgBouncer transaction pooling can fail or leave inconsistent session state.
- **Decision:** Runtime uses `DATABASE_URL` (pooled); Alembic (`backend/alembic/env.py`) strictly requires `DATABASE_URL_UNPOOLED` (direct) with `pool.NullPool` and sets `WindowsSelectorEventLoopPolicy` on Windows for Psycopg 3 async compatibility. `alembic.ini` keeps `sqlalchemy.url` blank.
- **Consequence:** Safe migrations without ever risking pooled DDL or hardcoded secrets.

## ADR-010: Read-Only `pgvector` Verification & Deferred Schema

- **Context:** `pgvector` (`0.8.7`) is already enabled on the Neon `development` branch, and business tables are not designed yet.
- **Decision:** Provide `verify_pgvector_extension()` as a read-only `pg_extension` query exposed via `GET /api/v1/health/db`. Do not run `CREATE EXTENSION` at startup and do not generate an empty initial Alembic migration yet.
- **Consequence:** Safe least-privilege runtime behavior and clean migration history when the first models arrive.

## ADR-011: Keep Unit Tests Offline; Gate Live Neon Tests

- **Context:** Automated test suites should stay fast, deterministic, and independent of external networks or serverless cold starts.
- **Decision:** Mock database interactions in `test_health.py` and `test_database.py`; gate the real Neon check behind `RUN_DB_INTEGRATION_TESTS=1`.
- **Consequence:** `python -m pytest -q` passes reliably offline while allowing explicit live branch verification on demand.
