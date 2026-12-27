# CloverScale AI Receptionist

Backend service for the CloverScale AI Receptionist — a real-time voice AI agent designed to integrate with the CloverScale website.

## Current Status

The **FastAPI backend foundation**, **Neon PostgreSQL + pgvector integration**, and **Lead Management API (`POST /api/v1/leads`)** are complete and verified:

- Centralized environment configuration via Pydantic Settings (`app/core/config.py`, `utf-8-sig` BOM-safe)
- Async SQLAlchemy 2.x + Psycopg 3 engine (`postgresql+psycopg://`) over Neon pooled connection (`DATABASE_URL`)
- Alembic async migrations over direct connection (`DATABASE_URL_UNPOOLED`), currently at revision `261d68c7e6fe` (`create leads table`) on the Neon `development` branch
- `Lead` SQLAlchemy ORM model (`leads` table) aligned with the CloverScale website contact form
- Public `POST /api/v1/leads` endpoint with strict Pydantic validation (`EmailStr`, length caps, phone validation, `extra="forbid"`), server-assigned `status="new"` and `source="website"`, and minimal safe response
- Read-only `pgvector` extension verification (`vector` `0.8.7` confirmed on `development` branch)
- Structured logging (`app/core/logging.py`) and consistent JSON error handlers (`app/core/exceptions.py`)
- Mocked unit test suite (`backend/tests/`) + opt-in live Neon integration tests
- Ruff lint/format and Pytest configuration (`backend/pyproject.toml`)

> Lead listing/admin CRUD, authentication, rate limiting, Make.com webhooks, RAG pipelines, LangGraph workflows, LiveKit voice transport, and frontend wiring are **not yet implemented**.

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
│   │       └── 261d68c7e6fe_create_leads_table.py
│   ├── pyproject.toml      # Pytest & Ruff configuration
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── router.py
│   │   │   └── routes/
│   │   │       ├── health.py
│   │   │       └── leads.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── exceptions.py
│   │   │   └── logging.py
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   ├── base.py     # Declarative Base + naming convention
│   │   │   ├── health.py   # SELECT 1 probe & read-only pgvector check
│   │   │   └── session.py  # Lazy async engine, session factory, dependency
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── lead.py     # Lead ORM model (leads table)
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── lead.py     # LeadCreateRequest / LeadCreateResponse
│   │   ├── agents/         # Reserved for future LangGraph agents
│   │   ├── rag/            # Reserved for future retrieval pipeline
│   │   ├── services/       # Reserved for future business services
│   │   ├── tools/          # Reserved for future agent tools
│   │   └── voice/          # Reserved for future real-time voice pipeline
│   └── tests/
│       ├── test_database.py
│       ├── test_health.py
│       ├── test_leads.py
│       └── test_root.py
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   └── IMPLEMENTATION_PLAN.md
├── knowledge-base/         # Reserved for future RAG documents
└── scripts/                # Reserved for future helper scripts
```

## Available Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Root API status and metadata |
| `GET` | `/api/v1/health` | Application health + sanitized `database` connectivity status (`200 OK`) |
| `GET` | `/api/v1/health/db` | Dedicated DB + read-only `pgvector` readiness check (`200 OK` / `503 Service Unavailable`) |
| `POST` | `/api/v1/leads` | Public lead submission endpoint (`201 Created`, returns `id`, `status`, `created_at` only) |
| `GET` | `/docs` | Swagger UI documentation |
| `GET` | `/redoc` | ReDoc documentation |
| `GET` | `/openapi.json` | OpenAPI JSON schema |

### Lead Submission Flow

```text
CloverScale Contact Form (future wiring)
  → POST /api/v1/leads
  → Pydantic validation (extra="forbid", EmailStr, length & phone checks)
  → Server assigns id (UUID), status="new", source="website"
  → Async SQLAlchemy insert + commit on Neon PostgreSQL (`leads`)
  → Returns 201 Created { id, status, created_at }
  → Future Make.com webhook trigger
```

**Privacy & Security Note:** No public `GET /api/v1/leads`, retrieval, update, or delete routes exist. Lead read/manage endpoints will only be added after authentication and authorization are built for the admin/CRM dashboard. Rate limiting and anti-spam protection (e.g., honeypot/throttling) are documented as future production-hardening work.

## Neon Database Strategy

Two Neon PostgreSQL branches are used:

- **`development`** (`br-round-thunder-bslg3wlu`): Used for all local development, testing, and migrations. Local `ai-receptionist/.env` stores only `development` credentials.
- **`production`**: Reserved strictly for production deployments. Never place production credentials in local dev `.env` files.

| Env Var | Connection Type | Used By |
| --- | --- | --- |
| `DATABASE_URL` | Pooled (`-pooler` / PgBouncer) | FastAPI runtime (`prepare_threshold=None`) |
| `DATABASE_URL_UNPOOLED` | Direct | Alembic migrations (`pool.NullPool`) |

## Running the Backend (Windows PowerShell)

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist\backend"
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

## Database Migrations (Alembic)

```powershell
python -m alembic current
python -m alembic revision --autogenerate -m "describe change"
python -m alembic upgrade head
```

## Running Tests & Code Quality

```powershell
# Unit tests (mocked — no live Neon DB required)
python -m pytest -q

# Optional live Neon development-branch checks (cleans up its own test record)
$env:RUN_DB_INTEGRATION_TESTS="1"
python -m pytest -v -k live
Remove-Item Env:RUN_DB_INTEGRATION_TESTS

# Linting & formatting
python -m ruff check app tests alembic
python -m ruff format --check app tests alembic
```

## Further Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/DECISIONS.md](docs/DECISIONS.md)
