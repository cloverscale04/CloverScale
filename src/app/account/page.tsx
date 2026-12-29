import { redirect } from "next/navigation";
import { getRoleHomeRoute, requireAuth } from "@/lib/auth/rbac";

export default async function AccountPage() {
  const session = await requireAuth();
  redirect(getRoleHomeRoute(session.user.role));
}
