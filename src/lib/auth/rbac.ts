import { redirect } from "next/navigation";
import { auth } from "@/auth";
import type { UserRole } from "@/lib/backend/accountClient";

export const ROLE_HOME_ROUTES: Record<UserRole, string> = {
  client: "/dashboard",
  team_member: "/team",
  super_admin: "/admin",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  client: "Client",
  team_member: "Team Member",
  super_admin: "Super Admin",
};

export function getRoleHomeRoute(role: UserRole): string {
  return ROLE_HOME_ROUTES[role] ?? "/dashboard";
}

/**
 * Server-side authentication guard. Redirects unauthenticated visitors to /login.
 */
export async function requireAuth() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
}

/**
 * Server-side RBAC guard. Enforces allowed roles and redirects unauthorized
 * users to their own role-appropriate workspace.
 */
export async function requireRole(allowedRoles: readonly UserRole[]) {
  const session = await requireAuth();
  if (!allowedRoles.includes(session.user.role)) {
    redirect(getRoleHomeRoute(session.user.role));
  }
  return session;
}
