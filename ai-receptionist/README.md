# CloverScale AI Receptionist

Backend service for the CloverScale AI Receptionist — a real-time voice AI agent designed to integrate with the CloverScale website.

## Current Status

The **FastAPI backend foundation**, **Neon PostgreSQL + pgvector integration**, **Lead Management API (`POST /api/v1/leads`)**, and **CORS + basic abuse protection** are complete and verified:

- Centralized environment configuration via Pydantic Settings (`app/core/config.py`, `utf-8-sig` BOM-safe)
- Strict, exact-origin `CORSMiddleware` (no wildcards, `allow_credentials=False`, exposes `Retry-After`)
- Lightweight single-process in-memory rate limiter for `POST /api/v1/leads` (`5` requests / `600s` per client IP)
- Hidden `website` honeypot field on `LeadCreateRequest` (never persisted, silently filtered)
- Async SQLAlchemy 2.x + Psycopg 3 engine (`postgresql+psycopg://`) over Neon pooled connection (`DATABASE_URL`)
- Alembic async migrations over direct connection (`DATABASE_URL_UNPOOLED`), currently at revision `261d68c7e6fe` (`create leads table`) on the Neon `development` branch
- Read-only `pgvector` extension verification (`vector` `0.8.7` confirmed on `development` branch)
- Structured logging (`app/core/logging.py`) and consistent JSON error handlers (`app/core/exceptions.py`)
- Mocked unit test suite (`backend/tests/`) + opt-in live Neon integration tests
- Ruff lint/format and Pytest configuration (`backend/pyproject.toml`)

> This is **basic** abuse protection, not complete bot/spam prevention. Lead listing/admin CRUD, authentication, distributed rate limiting, Make.com webhooks, RAG pipelines, LangGraph workflows, LiveKit voice transport, and frontend wiring are **not yet implemented**.

## Folder Structure

```text
ai-receptionist/
├── .env                    # Local development overrides (git-ignored)
├── .env.example            # Committed template (no real credentials)
├── .gitignore
├── README.md
├── backend/
│   ├── alembic.ini
│   ├── alembic/
│   │   ├── env.py
│   │   ├── script.py.mako
│   │   └── versions/
│   │       └── 261d68c7e6fe_create_leads_table.py
│   ├── pyproject.toml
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
│   │   │   ├── logging.py
│   │   │   └── rate_limit.py
│   │   ├── database/
│   │   ├── models/
│   │   │   └── lead.py
│   │   └── schemas/
│   │       └── lead.py
│   └── tests/
│       ├── test_database.py
│       ├── test_health.py
│       ├── test_leads.py
│       ├── test_root.py
│       └── test_security.py
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   └── IMPLEMENTATION_PLAN.md
├── knowledge-base/
└── scripts/
```

## Available Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Root API status and metadata |
| `GET` | `/api/v1/health` | Application health + sanitized `database` connectivity status (`200 OK`) |
| `GET` | `/api/v1/health/db` | Dedicated DB + read-only `pgvector` readiness check (`200 OK` / `503 Service Unavailable`) |
| `POST` | `/api/v1/leads` | Public lead submission endpoint (`201 Created`, rate limited `5 / 600s`, honeypot filtered) |
| `GET` | `/docs` | Swagger UI documentation |
| `GET` | `/redoc` | ReDoc documentation |
| `GET` | `/openapi.json` | OpenAPI JSON schema |

## CORS Configuration

Default approved origins (`CORS_ALLOWED_ORIGINS`, comma-separated exact origins only):

- `https://cloverscale.in`
- `https://www.cloverscale.in`
- `http://localhost:3000`
- `http://127.0.0.1:3000`

Settings reject wildcards (`*` and `*.vercel.app`). To allow a specific Vercel preview deployment, add its exact origin to `CORS_ALLOWED_ORIGINS` in the environment:

```text
CORS_ALLOWED_ORIGINS=https://cloverscale.in,https://www.cloverscale.in,https://my-exact-preview.vercel.app
```

- `allow_credentials=False` (no cookie authentication)
- Allowed methods: `GET`, `POST`, `OPTIONS`
- Allowed headers: `Content-Type`, `Authorization`
- Exposed headers: `Retry-After`

## Basic Abuse Protection (`POST /api/v1/leads`)

### 1. In-Memory Rate Limiter

- Default policy: **`5` requests per `600` seconds (10 minutes)** per client IP (`LEAD_RATE_LIMIT_MAX_REQUESTS`, `LEAD_RATE_LIMIT_WINDOW_SECONDS`).
- Returns **`429 Too Many Requests`** with `Retry-After` header before any database insert occurs.
- Uses a monotonic clock, `asyncio.Lock`, expired-entry sweeps, and a key cap (`LEAD_RATE_LIMIT_MAX_KEYS=10000`).
- Does **not** apply to health endpoints and does **not** log client IP addresses.
- **Trusted proxy handling:** `X-Forwarded-For` is **ignored by default** (`TRUSTED_PROXY_IPS=""`). Before deploying behind a reverse proxy (e.g., Render/Railway/Nginx/Cloudflare), set `TRUSTED_PROXY_IPS` to the exact comma-separated IP(s) of the proxy hop.
- **Limitations:** Counters reset on process restart and are not shared across multiple workers or instances. Replace with a distributed store (e.g., Redis/edge throttling) before horizontally scaling.

### 2. Honeypot Field (`website`)

- Optional `website` field (default `""`, max `255` chars) on `LeadCreateRequest`.
- Non-empty values are silently dropped (no DB row created) while returning the normal `201` response shape without revealing spam checks.
- The `website` value is never stored in PostgreSQL or echoed back.
- **Frontend integration note (not implemented yet):** Add a visually hidden, non-required `website` input (`aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`) outside visible form fields in the Next.js contact form.

> Remaining production anti-spam needs: distributed rate limiting, challenge/bot mitigation if abuse occurs, and monitoring/alerting on abnormal submission volume.

## Running Tests & Code Quality

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist\backend"
.\.venv\Scripts\Activate.ps1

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
