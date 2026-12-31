"use client";

import { type ReactNode, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Bell,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  User,
  Users,
} from "lucide-react";
import { LiquidEmeraldBackdrop } from "@/components/animations/LiquidEmeraldBackdrop";
import type { UserRole } from "@/lib/backend/accountClient";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const ROLE_LABELS: Record<UserRole, string> = {
  client: "Client",
  team_member: "Team Member",
  super_admin: "Super Admin",
};

const ROLE_HOME: Record<UserRole, string> = {
  client: "/dashboard",
  team_member: "/team",
  super_admin: "/admin",
};

interface WorkspaceShellProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: UserRole;
  };
  title: string;
  subtitle: string;
  children: ReactNode;
}

/**
 * Shared CloverScale dark-emerald workspace layout for /dashboard, /team,
 * /admin, and /account/* routes with role-filtered navigation and sign-out.
 */
export function WorkspaceShell({
  user,
  title,
  subtitle,
  children,
}: WorkspaceShellProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = el.querySelectorAll<HTMLElement>("[data-ws-in]");
      gsap.fromTo(
        items,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out" },
      );
    },
    { scope: containerRef },
  );

  const navItems = [
    {
      label:
        user.role === "super_admin"
          ? "Admin Console"
          : user.role === "team_member"
            ? "Team Workspace"
            : "Dashboard",
      href: ROLE_HOME[user.role],
      icon:
        user.role === "super_admin"
          ? Shield
          : user.role === "team_member"
            ? Users
            : LayoutDashboard,
    },
    { label: "Projects", href: "/account/projects", icon: FolderKanban },
    { label: "Notifications", href: "/account/notifications", icon: Bell },
    { label: "Profile", href: "/account/profile", icon: User },
    { label: "Settings", href: "/account/settings", icon: Settings },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050706] pb-24 pt-28 sm:pt-32">
      <LiquidEmeraldBackdrop />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Sidebar */}
          <aside
            data-ws-in
            className="rounded-2xl border border-emerald-400/18 bg-[#07140E]/80 p-5 backdrop-blur-xl lg:sticky lg:top-28 lg:col-span-3"
          >
            {/* User Summary */}
            <div className="flex items-center gap-3.5 border-b border-white/10 pb-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-400/30 bg-[#0B2A1C]">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name ?? "User"}
                    width={44}
                    height={44}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-white">
                  {user.name ?? "CloverScale User"}
                </p>
                <span className="mt-1 inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-emerald-300">
                  {ROLE_LABELS[user.role]}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav aria-label="Account Navigation" className="mt-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                      active
                        ? "bg-emerald-500/15 text-white ring-1 ring-emerald-400/30"
                        : "text-[#a9bdb2] hover:bg-white/[0.05] hover:text-white",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-emerald-300" : "text-[#789184]",
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Sign Out */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-[#a9bdb2] transition-colors hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          {/* Main Workspace Content */}
          <div className="space-y-6 lg:col-span-9">
            <header data-ws-in>
              <h1 className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1.5 text-[13px] text-[#9fb3a7]">{subtitle}</p>
            </header>

            <div data-ws-in className="space-y-6">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
