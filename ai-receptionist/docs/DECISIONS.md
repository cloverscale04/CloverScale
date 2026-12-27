# Architecture & Implementation Decisions

## ADR-001: Keep Backend Isolated in `ai-receptionist/`

- **Context:** The CloverScale Next.js frontend lives at the repository root (`CloverScale/`).
- **Decision:** Keep the Python AI receptionist backend self-contained inside `CloverScale/ai-receptionist/` with its own `.venv`, `.gitignore`, `.env`, `pyproject.toml`, `docs/`, and `tests/`.
- **Consequence:** Zero impact on the frontend build, lint, or dependencies; independent deployment path later.

## ADR-002: Application Factory (`create_app`) + Module-Level `app`

- **Context:** Uvicorn expects an ASGI app object (`app.main:app`), while future tests and environments benefit from constructing clean app instances.
- **Decision:** Implement `create_app()` in `app/main.py` and expose `app = create_app()`.
- **Consequence:** Works seamlessly with `uvicorn app.main:app --reload` today and enables isolated app creation in tests later.

## ADR-003: Centralized Pydantic Settings Anchored to Project Root

- **Context:** Running `uvicorn` or `pytest` from `backend/` vs `ai-receptionist/` can break relative `.env` lookups.
- **Decision:** Compute `PROJECT_ROOT = Path(__file__).resolve().parents[3]` in `app/core/config.py` and load `PROJECT_ROOT / ".env"` using `pydantic-settings` with `lru_cache` via `get_settings()`.
- **Consequence:** Consistent configuration loading regardless of working directory; route handlers never hardcode service names or environments.

## ADR-004: Modular `api_router` Aggregator

- **Context:** Mounting every route router directly in `main.py` scales poorly once RAG, chat, voice, and lead routes are added.
- **Decision:** Introduce `app/api/router.py` as the single aggregator mounted at `settings.api_v1_prefix`.
- **Consequence:** `main.py` stays thin and free of route sprawl or business logic.

## ADR-005: Consistent Error Envelope

- **Context:** FastAPI's default error responses differ across `HTTPException`, validation errors, and unhandled `500` exceptions.
- **Decision:** Register handlers in `app/core/exceptions.py` returning `{"error": {"code", "message", "details?"}}`. Unexpected `500` errors are logged server-side and return a generic message.
- **Consequence:** Predictable error handling for the frontend and voice client without leaking internal stack traces.

## ADR-006: Standard-Library Logging + Minimal Ruff Baseline

- **Context:** External logging libraries or strict lint rulesets add unnecessary friction during the foundation phase.
- **Decision:** Use Python's built-in `logging` module (configured idempotently via `app/core/logging.py`) and a focused Ruff ruleset (`E`, `F`, `I`, `UP`) in `backend/pyproject.toml`.
- **Consequence:** Zero extra dependencies, clean CI-ready checks, and readable logs compatible with Uvicorn and PowerShell.

## ADR-007: Defer PostgreSQL, RAG, and LiveKit

- **Context:** Establishing clean configuration, routing, error handling, logging, and tests first avoids compounding bugs when adding persistence and AI pipelines.
- **Decision:** Keep the foundation dependency-free at runtime (no DB connection, no AI model downloads, no paid APIs) until the foundation passes verification.
- **Consequence:** Fast local startup and deterministic unit tests.
