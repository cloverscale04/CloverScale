import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireAuth } from "@/lib/auth/rbac";
import { fetchAuthorizedProjects } from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Projects — CloverScale",
  robots: { index: false, follow: false },
};

export default async function AccountProjectsPage() {
  const session = await requireAuth();
  const projectsResult = await fetchAuthorizedProjects(
    session.user.id,
    session.user.role,
  );
  const projects = projectsResult.data;

  return (
    <WorkspaceShell
      user={session.user}
      title="Projects"
      subtitle="Projects authorized for your account and role."
    >
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-10 text-center backdrop-blur-xl">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <FolderKanban className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-lg font-normal text-white">
            Your next project starts here.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-[#9fb3a7]">
            When you begin a project with CloverScale, your workspace will keep
            the important updates and information organized.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-600 px-5 py-2 text-xs text-white transition-colors hover:bg-emerald-500"
            >
              Start a Project
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] uppercase tracking-[0.14em] text-emerald-300/85">
                  {project.category}
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  {project.status}
                </span>
              </div>
              <h2 className="mt-3 text-base font-medium text-white">
                {project.name}
              </h2>
              {project.summary && (
                <p className="mt-2 text-xs leading-relaxed text-[#9fb3a7]">
                  {project.summary}
                </p>
              )}
              <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-[#789184]">
                Last updated: {project.lastUpdated}
              </p>
            </div>
          ))}
        </div>
      )}
    </WorkspaceShell>
  );
}
