export type UserRole = "client" | "team_member" | "super_admin";

export interface AccountUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  phone?: string | null;
  role: UserRole;
  provider: "google";
  createdAt?: string | null;
}

export interface AccountProject {
  id: string;
  name: string;
  category: string;
  status: string;
  lastUpdated: string;
  summary?: string;
  clientName?: string;
  assignedTeam?: string[];
}

export interface AccountNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface BackendResult<T> {
  configured: boolean;
  data: T;
  error?: string;
}

const BACKEND_API_URL = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
const BACKEND_SERVICE_TOKEN = process.env.BACKEND_SERVICE_TOKEN;

export function isBackendConfigured(): boolean {
  return Boolean(BACKEND_API_URL && BACKEND_SERVICE_TOKEN);
}

async function callPartnerBackend<T>(
  path: string,
  init?: RequestInit,
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  if (!BACKEND_API_URL || !BACKEND_SERVICE_TOKEN) {
    return { ok: false, error: "Partner backend is not configured." };
  }

  try {
    const res = await fetch(`${BACKEND_API_URL}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${BACKEND_SERVICE_TOKEN}`,
        ...(init?.headers ?? {}),
      },
    });

    if (!res.ok) {
      return { ok: false, error: `Backend responded with ${res.status}` };
    }

    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch {
    return { ok: false, error: "Unable to reach partner backend." };
  }
}

/**
 * Upserts a Google OAuth user on the partner backend.
 * New registrations must default to "client" on the server.
 */
export async function upsertOAuthUser(input: {
  email: string;
  name?: string | null;
  image?: string | null;
  providerAccountId: string;
}): Promise<{ id: string; role: UserRole }> {
  if (!isBackendConfigured()) {
    return { id: input.providerAccountId, role: "client" };
  }

  const res = await callPartnerBackend<{ id: string; role: UserRole }>(
    "/api/internal/users/oauth-upsert",
    {
      method: "POST",
      body: JSON.stringify({
        email: input.email,
        name: input.name ?? null,
        image: input.image ?? null,
        provider: "google",
        providerAccountId: input.providerAccountId,
        defaultRole: "client",
      }),
    },
  );

  if (!res.ok) {
    return { id: input.providerAccountId, role: "client" };
  }

  return res.data;
}

/**
 * Fetches trusted server-side role & profile for an authenticated user.
 */
export async function fetchUserProfile(
  userId: string,
  email: string,
): Promise<BackendResult<AccountUser | null>> {
  if (!isBackendConfigured()) {
    return { configured: false, data: null };
  }

  const res = await callPartnerBackend<AccountUser>(
    `/api/internal/users/${encodeURIComponent(userId)}?email=${encodeURIComponent(email)}`,
  );

  if (!res.ok) {
    return { configured: true, data: null, error: res.error };
  }

  return { configured: true, data: res.data };
}

/**
 * Fetches projects authorized strictly for the given user & role.
 */
export async function fetchAuthorizedProjects(
  userId: string,
  role: UserRole,
): Promise<BackendResult<AccountProject[]>> {
  if (!isBackendConfigured()) {
    return { configured: false, data: [] };
  }

  const res = await callPartnerBackend<AccountProject[]>(
    `/api/internal/projects?userId=${encodeURIComponent(userId)}&role=${encodeURIComponent(role)}`,
  );

  if (!res.ok) {
    return { configured: true, data: [], error: res.error };
  }

  return { configured: true, data: res.data };
}

/**
 * Fetches notifications for the authenticated user.
 */
export async function fetchUserNotifications(
  userId: string,
): Promise<BackendResult<AccountNotification[]>> {
  if (!isBackendConfigured()) {
    return { configured: false, data: [] };
  }

  const res = await callPartnerBackend<AccountNotification[]>(
    `/api/internal/notifications?userId=${encodeURIComponent(userId)}`,
  );

  if (!res.ok) {
    return { configured: true, data: [], error: res.error };
  }

  return { configured: true, data: res.data };
}

/**
 * Fetches user list for Super Admin management only.
 */
export async function fetchAllUsersForAdmin(
  requesterId: string,
): Promise<BackendResult<AccountUser[]>> {
  if (!isBackendConfigured()) {
    return { configured: false, data: [] };
  }

  const res = await callPartnerBackend<AccountUser[]>(
    `/api/internal/admin/users?requesterId=${encodeURIComponent(requesterId)}`,
  );

  if (!res.ok) {
    return { configured: true, data: [], error: res.error };
  }

  return { configured: true, data: res.data };
}

/**
 * Updates editable profile fields (name & phone only; never role or provider).
 */
export async function updateOwnProfile(
  userId: string,
  payload: { name: string; phone?: string },
): Promise<BackendResult<AccountUser | null>> {
  if (!isBackendConfigured()) {
    return {
      configured: false,
      data: null,
      error: "Partner database API is not connected yet.",
    };
  }

  const res = await callPartnerBackend<AccountUser>(
    `/api/internal/users/${encodeURIComponent(userId)}/profile`,
    {
      method: "PATCH",
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone ?? null,
      }),
    },
  );

  if (!res.ok) {
    return { configured: true, data: null, error: res.error };
  }

  return { configured: true, data: res.data };
}

/**
 * Updates a user's RBAC role (Super Admin only).
 */
export async function updateUserRoleAdmin(
  requesterId: string,
  targetUserId: string,
  role: UserRole,
): Promise<BackendResult<AccountUser | null>> {
  if (!isBackendConfigured()) {
    return {
      configured: false,
      data: null,
      error: "Partner database API is not connected yet.",
    };
  }

  const res = await callPartnerBackend<AccountUser>(
    `/api/internal/admin/users/${encodeURIComponent(targetUserId)}/role?requesterId=${encodeURIComponent(requesterId)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ role }),
    },
  );

  if (!res.ok) {
    return { configured: true, data: null, error: res.error };
  }

  return { configured: true, data: res.data };
}
