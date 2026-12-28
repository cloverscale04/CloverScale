"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Megaphone,
  Search,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { SERVICES_LIST, type ServiceIconKey } from "@/data/navigation";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceIconKey, typeof Code2> = {
  "app-development": Smartphone,
  "fullstack-web-development": Code2,
  "shopify-ecommerce": ShoppingBag,
  "performance-marketing": TrendingUp,
  "ai-automation": Bot,
  "seo-organic-growth": Search,
  "social-media-marketing": Megaphone,
};

interface ServicesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: "desktop" | "mobile";
}

/**
 * Floating "What We Do" services dropdown (desktop) and expandable list (mobile).
 */
export function ServicesDropdown({
  isOpen,
  onClose,
  variant = "desktop",
}: ServicesDropdownProps) {
  if (variant === "mobile") {
    return (
      <div
        aria-hidden={!isOpen}
        className={cn(
          "grid transition-all duration-300 ease-out motion-reduce:transition-none",
          isOpen
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0 pointer-events-none",
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-2 space-y-1 rounded-xl border border-white/10 bg-white/[0.04] p-2">
            <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300/80">
              What We Do
            </p>
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  onClick={onClose}
                  className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-300">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-sm font-medium text-white">
                      <span>{service.title}</span>
                      {service.comingSoon && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          Coming Soon
                        </span>
                      )}
                    </span>
                    <span className="block text-xs text-white/60">
                      {service.subtitle}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="menu"
      aria-label="What We Do"
      aria-hidden={!isOpen}
      className={cn(
        "absolute left-1/2 top-full z-50 w-[440px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3 transition-all duration-200 ease-out motion-reduce:transition-none",
        isOpen
          ? "visible pointer-events-auto translate-y-0 opacity-100"
          : "invisible pointer-events-none -translate-y-1.5 opacity-0",
      )}
    >
      <div className="overflow-hidden rounded-2xl border border-black/8 bg-white/95 p-3 shadow-[0_20px_50px_rgba(5,12,9,0.22)] backdrop-blur-xl">
        <div className="mb-2 flex items-center justify-between px-3 pt-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-800/80">
            What We Do
          </span>
          <span className="h-px flex-1 ml-3 bg-emerald-950/10" />
        </div>

        <div className="space-y-0.5">
          {SERVICES_LIST.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Link
                key={service.title}
                href={service.href}
                role="menuitem"
                onClick={onClose}
                className="group flex items-center gap-3.5 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-emerald-950/[0.05] focus-visible:bg-emerald-950/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 motion-reduce:transition-none"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-900/10 bg-emerald-50/90 text-emerald-800 transition-colors duration-150 group-hover:border-emerald-700/20 group-hover:bg-emerald-700 group-hover:text-white group-focus-visible:border-emerald-700/20 group-focus-visible:bg-emerald-700 group-focus-visible:text-white motion-reduce:transition-none">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-sm font-semibold text-neutral-900">
                    <span className="flex items-center gap-2">
                      <span>{service.title}</span>
                      {service.comingSoon && (
                        <span className="rounded-full bg-emerald-950/10 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                          Coming Soon
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-emerald-700 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="block truncate text-xs text-neutral-500">
                    {service.subtitle}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
