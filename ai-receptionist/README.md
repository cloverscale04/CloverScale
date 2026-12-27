# CloverScale AI Receptionist

Backend service for the CloverScale AI Receptionist — a real-time voice AI agent designed to integrate with the CloverScale website.

## Current Status

The **FastAPI backend foundation** and **Neon PostgreSQL + pgvector database integration** are complete and verified:

- Centralized environment configuration via Pydantic Settings (`app/core/config.py`, `utf-8-sig` BOM-safe)
- Async SQLAlchemy 2.x + Psycopg 3 engine (`postgresql+psycopg://`) over Neon pooled connection (`DATABASE_URL`)
- Async session factory, reusable FastAPI dependency (`get_db_session`), and graceful shutdown disposal (`dispose_engine`)
- Declarative `Base` with deterministic constraint naming convention (`app/database/base.py`)
- Alembic async migration configuration using direct Neon connection (`DATABASE_URL_UNPOOLED`)
- Read-only `pgvector` extension verification (`vector` `0.8.7` confirmed on development branch)
- Structured standard-library logging (`app/core/logging.py`) and consistent JSON error handlers (`app/core/exceptions.py`)
- Automated unit tests (`backend/tests/`) + opt-in live Neon integration test
- Ruff lint/format and Pytest configuration (`backend/pyproject.toml`)

> Business ORM models, lead management, RAG pipelines, LangGraph workflows, LiveKit voice transport, and frontend integration are **not yet implemented**.

## Folder Structure

```text
ai-receptionist/
├── .env                    # Local development overrides (git-ignored)
├── .env.example            # Committed template (no real credentials)
├── .gitignore
├── README.md
├── backend/
│   ├── alembic.ini         # Alembic config (blank sqlalchemy.url; loaded via settings)
│   ├── alembic/
│   │   ├── env.py          # Async migration runner using DATABASE_URL_UNPOOLED
│   │   ├── script.py.mako
│   │   └── versions/
│   ├── pyproject.toml      # Pytest & Ruff configuration
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── router.py
│   │   │   └── routes/
│   │   │       └── health.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── exceptions.py
│   │   │   └── logging.py
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   ├── base.py     # Declarative Base + naming convention
│   │   │   ├── health.py   # SELECT 1 probe & read-only pgvector check
│   │   │   └── session.py  # Lazy async engine, session factory, dependency
│   │   ├── models/         # Base exported; reserved for future ORM models
│   │   ├── agents/         # Reserved for future LangGraph agents
│   │   ├── rag/            # Reserved for future retrieval pipeline
│   │   ├── services/       # Reserved for future business services
│   │   ├── tools/          # Reserved for future agent tools
│   │   └── voice/          # Reserved for future real-time voice pipeline
│   └── tests/
│       ├── test_database.py
│       ├── test_health.py
│       └── test_root.py
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   └── IMPLEMENTATION_PLAN.md
├── knowledge-base/         # Reserved for future RAG documents
└── scripts/                # Reserved for future helper scripts
```

## Neon Database Strategy

Two Neon PostgreSQL branches are used:

- **`development`**: Used for all local development, testing, and migrations during feature work. Local `ai-receptionist/.env` stores only `development` credentials.
- **`production`**: Reserved strictly for production deployments. Never place production credentials in local dev `.env` files or run experimental migrations against it.

### Pooled vs Direct Connections

| Env Var | Connection Type | Used By | Why |
| --- | --- | --- | --- |
| `DATABASE_URL` | Pooled (`-pooler` host / PgBouncer) | FastAPI runtime (`app/database/session.py`) | Efficient serverless connection sharing. Prepared statements are disabled automatically (`prepare_threshold=None`) for transaction-mode pooler safety. |
| `DATABASE_URL_UNPOOLED` | Direct | Alembic migrations (`alembic/env.py`) | DDL and transactional migrations must run over a direct connection rather than a transaction pooler. |

### pgvector Extension Status

The `vector` extension (`0.8.7`) is already enabled on the `development` branch. The backend **never** runs `CREATE EXTENSION` automatically on startup; instead, `verify_pgvector_extension()` performs a read-only lookup against `pg_extension`.

## Environment Setup (Windows PowerShell)

Requirements:
- Python **3.12.7**
- Virtual environment at `backend/.venv` (with `sqlalchemy[asyncio]` / `greenlet` installed)

Copy `.env.example` to `.env` if setting up a fresh machine:

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist"
Copy-Item .env.example .env
```

Never commit `.env` or paste real connection strings into docs or code.

Key environment variables (see `.env.example`):

| Variable | Default | Description |
| --- | --- | --- |
| `APP_NAME` | `CloverScale AI Receptionist` | Display name in API metadata and responses |
| `APP_ENV` | `development` | Runtime environment name |
| `APP_VERSION` | `0.1.0` | API version string |
| `API_V1_PREFIX` | `/api/v1` | Prefix for versioned API routes |
| `LOG_LEVEL` | `INFO` | Logging level (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`) |
| `DATABASE_URL` | `None` | Neon pooled connection string (masked via `SecretStr`) |
| `DATABASE_URL_UNPOOLED` | `None` | Neon direct connection string for Alembic (masked via `SecretStr`) |
| `DB_POOL_SIZE` | `5` | SQLAlchemy pool size |
| `DB_MAX_OVERFLOW` | `5` | Max overflow connections beyond `DB_POOL_SIZE` |
| `DB_POOL_TIMEOUT` | `30` | Seconds to wait for a pooled connection |
| `DB_POOL_RECYCLE` | `300` | Seconds before recycling idle connections |
| `DB_CONNECT_TIMEOUT` | `10` | Psycopg connection timeout in seconds |
| `DB_SSL_REQUIRE` | `true` | Enforces `sslmode=require` on non-local hosts |
| `DB_ECHO` | `false` | Enables SQL query echo logging when `true` |

## Running the Backend (Windows PowerShell)

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist\backend"
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

> **Windows note for Psycopg 3 async:** On Windows, Python's default `ProactorEventLoop` is not supported by Psycopg async mode. Both `alembic/env.py` and the opt-in live test set `WindowsSelectorEventLoopPolicy` automatically on `win32`.

## Available Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Root API status and metadata |
| `GET` | `/api/v1/health` | Application health + sanitized `database` connectivity status (`200 OK`) |
| `GET` | `/api/v1/health/db` | Dedicated DB + read-only `pgvector` readiness check (`200 OK` / `503 Service Unavailable`) |
| `GET` | `/docs` | Swagger UI documentation |
| `GET` | `/redoc` | ReDoc documentation |
| `GET` | `/openapi.json` | OpenAPI JSON schema |

## Database Migration Workflow (Alembic)

Run from `ai-receptionist/backend/` with `.venv` active (uses `DATABASE_URL_UNPOOLED`):

```powershell
# Inspect current revision (read-only)
python -m alembic current

# Generate a new migration once ORM models are added
python -m alembic revision --autogenerate -m "describe change"

# Apply migrations
python -m alembic upgrade head
```

No initial migration has been generated yet because no business tables exist.

## Running Tests & Code Quality

From `ai-receptionist/backend/` with `.venv` active:

```powershell
# Unit tests (mocked — no live Neon DB required)
python -m pytest -q

# Optional live Neon development-branch integration check (read-only)
$env:RUN_DB_INTEGRATION_TESTS="1"
python -m pytest tests/test_database.py -k test_live_neon_connection_and_pgvector -v
Remove-Item Env:RUN_DB_INTEGRATION_TESTS

# Linting and formatting checks
python -m ruff check app tests alembic
python -m ruff format --check app tests alembic
```

## Further Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/DECISIONS.md](docs/DECISIONS.md)
