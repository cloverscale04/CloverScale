# CloverScale AI Receptionist

Backend service for the CloverScale AI Receptionist — a real-time voice AI agent designed to integrate with the CloverScale website.

## Current Status

The initial **FastAPI backend foundation** is complete and verified:

- Centralized environment configuration via Pydantic Settings (`app/core/config.py`)
- Structured standard-library logging (`app/core/logging.py`)
- Consistent JSON error handlers (`app/core/exceptions.py`)
- Application factory (`create_app()`) with lifespan logging and OpenAPI/Swagger metadata (`app/main.py`)
- Modular API router (`app/api/router.py`) with health route (`app/api/routes/health.py`)
- Automated `TestClient` suite (`backend/tests/`)
- Ruff and Pytest configuration (`backend/pyproject.toml`)

> PostgreSQL, RAG, LangGraph workflows, and LiveKit voice transport are **not yet implemented**.

## Folder Structure

```text
ai-receptionist/
├── .env                  # Local environment overrides (git-ignored)
├── .env.example          # Committed template of non-secret variables
├── .gitignore
├── README.md
├── backend/
│   ├── pyproject.toml    # Pytest & Ruff configuration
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
│   │   ├── agents/       # Reserved for future LangGraph agents
│   │   ├── database/     # Reserved for future SQLAlchemy/Alembic setup
│   │   ├── models/       # Reserved for future ORM models
│   │   ├── rag/          # Reserved for future retrieval pipeline
│   │   ├── services/     # Reserved for future business services
│   │   ├── tools/        # Reserved for future agent tools
│   │   └── voice/        # Reserved for future real-time voice pipeline
│   └── tests/
│       ├── test_health.py
│       └── test_root.py
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   └── IMPLEMENTATION_PLAN.md
├── knowledge-base/       # Reserved for future RAG documents
└── scripts/              # Reserved for future helper scripts
```

## Environment Setup (Windows PowerShell)

Requirements:
- Python **3.12.7**
- Existing virtual environment at `backend/.venv`

Copy `.env.example` to `.env` if needed:

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist"
Copy-Item .env.example .env
```

Environment variables (see `.env.example`):

| Variable | Default | Description |
| --- | --- | --- |
| `APP_NAME` | `CloverScale AI Receptionist` | Display name in API metadata and responses |
| `APP_ENV` | `development` | Runtime environment name |
| `APP_VERSION` | `0.1.0` | API version string |
| `API_V1_PREFIX` | `/api/v1` | Prefix for versioned API routes |
| `LOG_LEVEL` | `INFO` | Logging level (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`) |

`.env` is always loaded from the `ai-receptionist/` project root regardless of working directory.

## Running the Backend (Windows PowerShell)

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist\backend"
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

Or without activating the venv:

```powershell
Set-Location "C:\Users\kv997\Downloads\Startup\CloverScale\ai-receptionist\backend"
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

## Available Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Root API status and metadata |
| `GET` | `/api/v1/health` | Service health check (uses central settings) |
| `GET` | `/docs` | Swagger UI documentation |
| `GET` | `/redoc` | ReDoc documentation |
| `GET` | `/openapi.json` | OpenAPI JSON schema |

## Error Response Format

HTTP errors, validation errors (`422`), and unexpected server errors (`500`) share a consistent JSON envelope:

```json
{
  "error": {
    "code": "HTTP_404",
    "message": "Not Found"
  }
}
```

Validation errors also include a `details` field. Unexpected `500` errors are logged server-side without exposing tracebacks to clients.

## Running Tests & Linting

From `ai-receptionist/backend/` with `.venv` active:

```powershell
python -m pytest -q
python -m ruff check app tests
```

## Further Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/DECISIONS.md](docs/DECISIONS.md)
