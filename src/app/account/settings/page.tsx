import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireAuth, ROLE_LABELS } from "@/lib/auth/rbac";

export const metadata: Metadata = {
  title: "Account Settings — CloverScale",
  robots: { index: false, follow: false },
};

export default async function AccountSettingsPage() {
  const session = await requireAuth();

  return (
    <WorkspaceShell
      user={session.user}
      title="Account Settings"
      subtitle="Review your authentication method, session security, and workspace access."
    >
      <div className="space-y-5 rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl sm:p-8">
        <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-medium text-white">
              Authentication &amp; Access
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#9fb3a7]">
              Your account is authenticated via Google OAuth and managed with
              server-side HTTP-only session cookies.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-white/8 bg-[#050706]/55 p-4">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[#789184]">
              Signed-in Email
            </dt>
            <dd className="mt-1.5 text-[13px] text-white">
              {session.user.email}
            </dd>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#050706]/55 p-4">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[#789184]">
              Workspace Role
            </dt>
            <dd className="mt-1.5 text-[13px] text-emerald-300">
              {ROLE_LABELS[session.user.role]}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#9fb3a7]">
          <span>Need help or want to update your account details?</span>
          <div className="flex items-center gap-3">
            <Link
              href="/account/profile"
              className="rounded-full border border-white/15 px-4 py-2 text-white transition-colors hover:border-emerald-400/40"
            >
              Edit Profile
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-emerald-600 px-4 py-2 text-white transition-colors hover:bg-emerald-500"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </WorkspaceShell>
  );
}
