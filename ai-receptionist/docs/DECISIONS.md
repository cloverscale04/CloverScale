# Architecture & Implementation Decisions

## ADR-001: Keep Backend Isolated in `ai-receptionist/`

- **Decision:** Keep the Python AI receptionist backend self-contained inside `CloverScale/ai-receptionist/` with its own `.venv`, `.gitignore`, `.env`, `pyproject.toml`, `docs/`, and `tests/`.

## ADR-002: Application Factory (`create_app`) + Module-Level `app`

- **Decision:** Implement `create_app(app_settings=...)` in `app/main.py` and expose `app = create_app()`.

## ADR-003: Centralized Pydantic Settings Anchored to Project Root

- **Decision:** Load `PROJECT_ROOT / ".env"` with `utf-8-sig` encoding in `app/core/config.py`, mask DB URLs with `SecretStr`, and expose a cached `get_settings()`.

## ADR-004: Modular `api_router` Aggregator

- **Decision:** Maintain `app/api/router.py` as the single router aggregator mounted at `settings.api_v1_prefix`.

## ADR-005: Consistent Error Envelope

- **Decision:** Register handlers in `app/core/exceptions.py` returning `{"error": {"code", "message", "details?"}}` (using `jsonable_encoder` for Pydantic validation errors). Unexpected `500` errors never leak tracebacks.

## ADR-006: Standard-Library Logging + Minimal Ruff Baseline

- **Decision:** Use Python's built-in `logging` module and a focused Ruff ruleset (`E`, `F`, `I`, `UP`) in `backend/pyproject.toml`.

## ADR-007: Reuse Existing `app/database/` Package

- **Decision:** Implement the SQLAlchemy layer inside `app/database/` rather than creating a duplicate `app/db/` package.

## ADR-008: SQLAlchemy 2 Async + Psycopg 3 with Lazy Singleton Engine

- **Decision:** Use `postgresql+psycopg://` (`sqlalchemy[asyncio]` / `greenlet`), lazy singleton `AsyncEngine`, `pool_pre_ping=True`, conservative pool sizing, and `prepare_threshold=None` on `-pooler` hosts. Dispose cleanly on FastAPI shutdown.

## ADR-009: Separate Pooled Runtime URL from Direct Alembic URL

- **Decision:** Runtime uses `DATABASE_URL` (pooled); Alembic strictly requires `DATABASE_URL_UNPOOLED` (direct) with `pool.NullPool` and `WindowsSelectorEventLoopPolicy` on Windows.

## ADR-010: Read-Only `pgvector` Verification

- **Decision:** Verify `pgvector` via read-only `pg_extension` query on `GET /api/v1/health/db`; never run `CREATE EXTENSION` on startup.

## ADR-011: Keep Unit Tests Offline; Gate Live Neon Tests

- **Decision:** Mock DB interactions in unit tests; gate live Neon checks behind `RUN_DB_INTEGRATION_TESTS=1`.

## ADR-012: Flexible `leads` Schema Without Unique Email Constraint

- **Decision:** Allow repeat inquiries per email, store `service_interest` flexibly, and include nullable `budget`, `timeline`, and `referral_source` columns matching the Next.js contact form.

## ADR-013: Write-Only Public Leads Endpoint Until Auth Exists

- **Decision:** Enforce `extra="forbid"`, return only `{ id, status, created_at }`, never log PII, and omit all `GET`/`PATCH`/`PUT`/`DELETE` lead routes until admin auth exists.

## ADR-014: Exact-Origin CORS Without Wildcards or Credentials

- **Context:** The public contact form will call the API cross-origin from `cloverscale.in`, local dev (`localhost:3000` / `127.0.0.1:3000`), and specific preview URLs.
- **Decision:** Configure `CORSMiddleware` from `CORS_ALLOWED_ORIGINS` (comma-separated exact origins only; reject `*` and `*.vercel.app` wildcards), set `allow_credentials=False`, limit methods to `GET`, `POST`, `OPTIONS`, limit headers to `Content-Type`, `Authorization`, and expose `Retry-After`.
- **Consequence:** Safe browser access with zero wildcard reflection; preview deployments require adding exact origins.

## ADR-015: Dependency-Free In-Memory Rate Limiter + Trusted Proxy Opt-In

- **Context:** Public lead submission needs basic abuse protection without introducing Redis, paid services, or extra packages yet.
- **Decision:** Implement an async-safe sliding-window `InMemoryRateLimiter` (`5` requests / `600s` per client IP, `429` + `Retry-After`, bounded keys, monotonic clock) on `POST /api/v1/leads` only. Ignore `X-Forwarded-For` unless the peer IP is listed in `TRUSTED_PROXY_IPS`. Never log client IP addresses.
- **Consequence:** Protects a single process against naive floods today; must be replaced by a distributed limiter before scaling horizontally across multiple workers or instances.

## ADR-016: Silent Honeypot Field (`website`)

- **Context:** Automated form bots frequently populate hidden text fields that humans never see.
- **Decision:** Accept an optional `website` field (default `""`, max `255` chars) while preserving `extra="forbid"`. When non-empty, skip DB persistence silently and return the standard `201` response contract without exposing spam detection logic or storing the field.
- **Consequence:** Filters low-effort bots with zero DB writes or UX changes; not a substitute for full bot mitigation under sustained attack.
