# Architecture — CloverScale AI Receptionist

## Scope

This document describes the **currently implemented** FastAPI backend foundation, Neon PostgreSQL + `pgvector` integration, Lead Management API (`POST /api/v1/leads`), and basic edge/abuse protection (strict CORS, single-process rate limiting, and honeypot filtering). Authentication, admin lead CRUD, distributed rate limiting, Make.com automation, RAG, LangGraph, LiveKit, and frontend wiring remain future phases.

## High-Level Request & Data Flow

```text
Browser / Client
      │
      ▼
CORSMiddleware (exact origins only, no credentials, exposes Retry-After)
      │
      ▼
FastAPI App (app/main.py — create_app())
  ├── Lifespan: startup logging / shutdown await dispose_engine()
  ├── Exception handlers (app/core/exceptions.py — uniform JSON error envelope)
  ├── GET /  (RootResponse)
  └── api_router (app/api/router.py, prefix=settings.api_v1_prefix)
        ├── health.router (unthrottled)
        │     ├── GET /health     ──► App health + SELECT 1 status
        │     └── GET /health/db  ──► SELECT 1 + pg_extension ('vector') check
        └── leads.router
              └── POST /leads
                    ├── 1. enforce_lead_rate_limit (5 / 600s, 429 + Retry-After)
                    ├── 2. LeadCreateRequest validation (extra="forbid", EmailStr)
                    ├── 3. Honeypot check (`website != ""` → skip DB, silent 201)
                    └── 4. Async SQLAlchemy insert (status="new", source="website")
```

## Security Controls Implemented

### CORS (`CORSMiddleware` in `app/main.py`)
- Exact origins validated via `Settings.cors_allowed_origins` (default: `https://cloverscale.in`, `https://www.cloverscale.in`, `http://localhost:3000`, `http://127.0.0.1:3000`).
- Wildcards (`*`, `*.vercel.app`) are rejected at startup/validation.
- `allow_credentials=False`; `allow_methods=["GET", "POST", "OPTIONS"]`; `allow_headers=["Content-Type", "Authorization"]`; `expose_headers=["Retry-After"]`.
- Wraps exception handlers so `429` responses include CORS headers and expose `Retry-After`.

### Rate Limiting (`app/core/rate_limit.py`)
- Sliding-window `InMemoryRateLimiter` synchronized with `asyncio.Lock` and `time.monotonic`.
- Bounded memory via periodic expired-entry sweeps and `LEAD_RATE_LIMIT_MAX_KEYS` (`10000`) oldest-activity eviction.
- Default policy: `5` requests per `600s` per client IP on `POST /api/v1/leads` only.
- **Proxy safety:** `resolve_client_ip()` uses `request.client.host` by default and inspects `X-Forwarded-For` right-to-left **only** when the peer IP appears in `TRUSTED_PROXY_IPS`.
- **No PII logs:** Never logs client IP addresses.
- **Known limits:** Resets on restart and is per-process only; not suitable as a sole control for horizontally scaled deployments.

### Honeypot (`website` in `app/schemas/lead.py` & `app/api/routes/leads.py`)
- Optional `website` field (default `""`, max `255` chars); never persisted in PostgreSQL and never echoed in responses.
- Non-empty value returns the normal `201` `{ id, status, created_at }` contract without touching PostgreSQL or revealing spam-detection internals.
- Future Next.js contact form must render `website` as a visually hidden, non-required input outside visible form fields.

## Leads Schema (`leads` table)

Created by Alembic revision `261d68c7e6fe` on Neon `development` (`br-round-thunder-bslg3wlu`):

| Column | Type | Nullable | Default / Index |
| --- | --- | --- | --- |
| `id` | `UUID` | No | PK (`pk_leads`), `uuid.uuid4` |
| `full_name` | `VARCHAR(150)` | No | — |
| `email` | `VARCHAR(254)` | No | Non-unique index (`ix_leads_email`), lowercased |
| `phone` | `VARCHAR(32)` | Yes | International format (7–20 digits) |
| `company` | `VARCHAR(150)` | Yes | — |
| `service_interest` | `VARCHAR(500)` | Yes | Flexible string |
| `budget` | `VARCHAR(64)` | Yes | Aligned with Next.js contact form |
| `timeline` | `VARCHAR(64)` | Yes | Aligned with Next.js contact form |
| `referral_source` | `VARCHAR(100)` | Yes | Aligned with Next.js contact form |
| `message` | `TEXT` | No | Max `5000` chars at API layer |
| `status` | `VARCHAR(32)` | No | Server default `'new'`, indexed |
| `source` | `VARCHAR(50)` | No | Server default `'website'`, indexed |
| `created_at` | `TIMESTAMPTZ` | No | Server default `now()`, indexed |
| `updated_at` | `TIMESTAMPTZ` | No | Server default `now()`, `onupdate=func.now()` |

## Remaining Production Hardening

- Distributed rate limiting (e.g., Redis or edge/CDN rate limiting) before scaling to multiple workers/instances.
- Dedicated reverse-proxy configuration setting exact `TRUSTED_PROXY_IPS`.
- Stronger bot/spam mitigation (e.g., Turnstile/CAPTCHA or behavioral checks) if automated abuse appears.
- Authentication & RBAC before adding any lead read/update/delete admin routes.
