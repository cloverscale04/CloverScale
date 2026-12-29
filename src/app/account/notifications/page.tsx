import type { Metadata } from "next";
import { Bell } from "lucide-react";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireAuth } from "@/lib/auth/rbac";
import { fetchUserNotifications } from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Notifications — CloverScale",
  robots: { index: false, follow: false },
};

export default async function AccountNotificationsPage() {
  const session = await requireAuth();
  const notifResult = await fetchUserNotifications(session.user.id);
  const notifications = notifResult.data;

  return (
    <WorkspaceShell
      user={session.user}
      title="Notifications"
      subtitle="Updates on your projects and account activity."
    >
      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-10 text-center backdrop-blur-xl">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <Bell className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-base font-medium text-white">
            No notifications yet
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[#9fb3a7]">
            When project updates or account messages arrive, they will appear
            here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-medium text-white">{item.title}</h2>
                <span className="text-[11px] text-[#789184]">
                  {item.createdAt}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9fb3a7]">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </WorkspaceShell>
  );
}
