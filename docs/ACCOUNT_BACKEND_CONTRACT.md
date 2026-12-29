# CloverScale Account & RBAC Backend Integration Contract

The frontend uses **Auth.js (NextAuth v5)** with **Google OAuth** and delegates all persistent user, role, project, and notification records to the partner-managed backend via server-to-server calls (`src/lib/backend/accountClient.ts`).

## Required Environment Variables

```env
AUTH_SECRET=                # NextAuth secret (openssl rand -base64 32)
AUTH_GOOGLE_ID=             # Google OAuth Client ID
AUTH_GOOGLE_SECRET=         # Google OAuth Client Secret
BACKEND_API_URL=            # Partner backend base URL (e.g. https://api.cloverscale.in)
BACKEND_SERVICE_TOKEN=      # Server-only bearer token (never exposed to browser)
```

## Expected Partner Backend Endpoints

All requests include `Authorization: Bearer <BACKEND_SERVICE_TOKEN>`.

1. **`POST /api/internal/users/oauth-upsert`**
   - Body: `{ email, name, image, provider: "google", providerAccountId, defaultRole: "client" }`
   - Behavior: Creates user with `role: "client"` if new; otherwise returns existing user's `{ id, role }`.

2. **`GET /api/internal/users/:id?email=...`**
   - Returns: `{ id, name, email, image, phone, role, provider, createdAt }`

3. **`PATCH /api/internal/users/:id/profile`**
   - Body: `{ name, phone }` (must ignore/reject `role` and `provider` changes)
   - Returns: Updated `AccountUser`

4. **`GET /api/internal/projects?userId=...&role=...`**
   - Enforces ownership/assignment server-side using the user's DB role:
     - `client`: only projects owned by `userId`
     - `team_member`: only projects assigned to `userId`
     - `super_admin`: all permitted projects
   - Returns: `AccountProject[]`

5. **`GET /api/internal/notifications?userId=...`**
   - Returns: `AccountNotification[]`

6. **`GET /api/internal/admin/users?requesterId=...`** (Super Admin only)
   - Returns: `AccountUser[]`

7. **`PATCH /api/internal/admin/users/:id/role?requesterId=...`** (Super Admin only)
   - Body: `{ role: "client" | "team_member" | "super_admin" }`
   - Returns: Updated `AccountUser`
