import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban, Settings } from "lucide-react";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireRole } from "@/lib/auth/rbac";
import {
  fetchAuthorizedProjects,
  fetchUserNotifications,
} from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Team Workspace — CloverScale",
  robots: { index: false, follow: false },
};

export default async function TeamDashboardPage() {
  const session = await requireRole(["team_member"]);
  const [projectsRes, notifRes] = await Promise.all([
    fetchAuthorizedProjects(session.user.id, session.user.role),
    fetchUserNotifications(session.user.id),
  ]);

  const assignedProjects = projectsRes.data;
  const updates = notifRes.data;

  return (
    <WorkspaceShell
      user={session.user}
      title="Team Workspace"
      subtitle="View assigned projects, permitted client details, and project updates."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#789184]">
            Assigned Projects
          </p>
          <p className="mt-2 text-2xl font-normal text-white">
            {assignedProjects.length}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#789184]">
            Activity Updates
          </p>
          <p className="mt-2 text-2xl font-normal text-white">
            {updates.length}
          </p>
        </div>

        <Link
          href="/account/profile"
          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl transition-colors hover:border-emerald-400/35"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#789184]">
              Profile
            </span>
            <Settings className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          </div>
          <p className="mt-2 text-[13px] text-white">
            Manage profile settings →
          </p>
        </Link>
      </div>

      {/* Assigned Projects */}
      <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl">
        <h2 className="text-base font-medium text-white">Assigned Projects</h2>

        {assignedProjects.length === 0 ? (
          <div className="py-10 text-center">
            <FolderKanban
              className="mx-auto h-6 w-6 text-emerald-300/75"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm text-white">
              No projects assigned yet
            </p>
            <p className="mt-1 text-xs text-[#9fb3a7]">
              Assigned client projects and updates will appear here once
              connected to the backend.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {assignedProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-white/10 bg-[#050706]/55 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-emerald-300/85">
                    {project.category}
                  </span>
                  <span className="text-[11px] text-[#9fb3a7]">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-medium text-white">
                  {project.name}
                </h3>
                {project.clientName && (
                  <p className="mt-1 text-xs text-[#9fb3a7]">
                    Client: {project.clientName}
                  </p>
                )}
                <p className="mt-2 text-[11px] text-[#789184]">
                  Last updated: {project.lastUpdated}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </WorkspaceShell>
  );
}
