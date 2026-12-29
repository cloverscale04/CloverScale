import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  FolderKanban,
  LifeBuoy,
  Settings,
} from "lucide-react";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireRole } from "@/lib/auth/rbac";
import {
  fetchAuthorizedProjects,
  fetchUserNotifications,
} from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Client Dashboard — CloverScale",
  robots: { index: false, follow: false },
};

export default async function ClientDashboardPage() {
  const session = await requireRole(["client"]);
  const [projectsRes, notifRes] = await Promise.all([
    fetchAuthorizedProjects(session.user.id, session.user.role),
    fetchUserNotifications(session.user.id),
  ]);

  const projects = projectsRes.data;
  const notifications = notifRes.data;
  const firstName = session.user.name?.split(" ")[0] ?? "there";

  return (
    <WorkspaceShell
      user={session.user}
      title={`Welcome back, ${firstName}.`}
      subtitle="Your client workspace for project status, updates, and account settings."
    >
      {/* Quick Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#789184]">
            Active Projects
          </p>
          <p className="mt-2 text-2xl font-normal text-white">
            {projects.length}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#789184]">
            Notifications
          </p>
          <p className="mt-2 text-2xl font-normal text-white">
            {notifications.length}
          </p>
        </div>

        <Link
          href="/contact"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-400/20 bg-[#071C13]/55 p-5 backdrop-blur-xl transition-colors hover:border-emerald-400/45"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.14em] text-emerald-300">
              Support
            </span>
            <LifeBuoy className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          </div>
          <p className="mt-2 text-[13px] text-white group-hover:text-emerald-300">
            Submit a support or project enquiry →
          </p>
        </Link>
      </div>

      {/* Active Projects or Empty State */}
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-10 text-center backdrop-blur-xl sm:p-12">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <FolderKanban className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-xl font-normal text-white">
            Your next project starts here.
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-[13px] leading-relaxed text-[#9fb3a7]">
            When you begin a project with CloverScale, your workspace will keep
            the important updates and information organized.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-xs text-white transition-colors hover:bg-emerald-500"
            >
              Start a Project
            </Link>
            <Link
              href="/account/settings"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs text-white transition-colors hover:border-emerald-400/40"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quick Settings</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-white">
              Active Projects
            </h2>
            <Link
              href="/account/projects"
              className="text-xs text-emerald-300 hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-emerald-300/85">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-medium text-white">
                  {project.name}
                </h3>
                <p className="mt-3 text-[11px] text-[#789184]">
                  Last update: {project.lastUpdated}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Notifications */}
      <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <h2 className="text-sm font-medium text-white">
              Recent Updates &amp; Notifications
            </h2>
          </div>
          <Link
            href="/account/notifications"
            className="text-xs text-emerald-300 hover:underline"
          >
            View all
          </Link>
        </div>

        {notifications.length === 0 ? (
          <p className="mt-3 text-xs text-[#9fb3a7]">
            No recent updates yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {notifications.slice(0, 4).map((n) => (
              <li
                key={n.id}
                className="flex items-center justify-between gap-4 border-t border-white/8 pt-2.5 text-xs"
              >
                <span className="text-white">{n.title}</span>
                <span className="shrink-0 text-[11px] text-[#789184]">
                  {n.createdAt}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </WorkspaceShell>
  );
}
