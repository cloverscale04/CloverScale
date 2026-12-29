import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban, Settings, Shield, Users } from "lucide-react";
import { AdminRoleManager } from "@/components/account/AdminRoleManager";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireRole } from "@/lib/auth/rbac";
import {
  fetchAllUsersForAdmin,
  fetchAuthorizedProjects,
} from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Admin Console — CloverScale",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await requireRole(["super_admin"]);
  const [usersRes, projectsRes] = await Promise.all([
    fetchAllUsersForAdmin(session.user.id),
    fetchAuthorizedProjects(session.user.id, session.user.role),
  ]);

  const users = usersRes.data;
  const projects = projectsRes.data;

  return (
    <WorkspaceShell
      user={session.user}
      title="Super Admin Console"
      subtitle="Manage users, RBAC roles, projects, team assignments, and administrative settings."
    >
      {/* Overview Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between text-[#789184]">
            <span className="text-[11px] uppercase tracking-[0.12em]">
              Users
            </span>
            <Users className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-normal text-white">{users.length}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between text-[#789184]">
            <span className="text-[11px] uppercase tracking-[0.12em]">
              Projects
            </span>
            <FolderKanban
              className="h-4 w-4 text-emerald-300"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-normal text-white">
            {projects.length}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between text-[#789184]">
            <span className="text-[11px] uppercase tracking-[0.12em]">
              Team Members
            </span>
            <Shield className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-normal text-white">
            {users.filter((u) => u.role === "team_member").length}
          </p>
        </div>

        <Link
          href="/account/settings"
          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07140E]/75 p-5 backdrop-blur-xl transition-colors hover:border-emerald-400/35"
        >
          <div className="flex items-center justify-between text-[#789184]">
            <span className="text-[11px] uppercase tracking-[0.12em]">
              Settings
            </span>
            <Settings
              className="h-4 w-4 text-emerald-300"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-xs text-white">Admin Settings →</p>
        </Link>
      </div>

      {/* User & Role Management */}
      <AdminRoleManager
        users={users}
        backendConfigured={usersRes.configured}
      />

      {/* Project & Team Management */}
      <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-medium text-white">
            Project &amp; Team Management
          </h2>
          <Link
            href="/account/projects"
            className="text-xs text-emerald-300 hover:underline"
          >
            Full project list
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="mt-3 text-xs text-[#9fb3a7]">
            No project records available yet. Projects created in the partner
            backend will appear here for team assignment and oversight.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-white/10 bg-[#050706]/55 p-4"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="uppercase tracking-[0.12em] text-emerald-300">
                    {project.category}
                  </span>
                  <span className="text-[#9fb3a7]">{project.status}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white">
                  {project.name}
                </p>
                {project.assignedTeam && project.assignedTeam.length > 0 && (
                  <p className="mt-1 text-xs text-[#9fb3a7]">
                    Team: {project.assignedTeam.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </WorkspaceShell>
  );
}
