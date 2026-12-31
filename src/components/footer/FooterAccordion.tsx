"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterLinkItem {
  label: string;
  href: string;
}

interface FooterAccordionProps {
  title: string;
  links: readonly FooterLinkItem[];
  className?: string;
}

/**
 * Collapsible centered accordion on mobile (< sm) and always-open column on >= sm.
 */
export function FooterAccordion({
  title,
  links,
  className,
}: FooterAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div data-footer-reveal className={cn("text-center sm:text-left", className)}>
      {/* Mobile accordion trigger */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="mx-auto flex w-full max-w-xs items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/90 transition-colors hover:border-emerald-400/30 sm:hidden"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open ? "rotate-180 text-emerald-300" : "text-white/60",
          )}
          aria-hidden="true"
        />
      </button>

      {/* Mobile collapsible submenu */}
      <div
        className={cn(
          "grid transition-all duration-300 ease-out sm:hidden",
          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none",
        )}
      >
        <div className="overflow-hidden">
          <ul className="space-y-2.5 pb-1 pt-3.5">
            {links.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[13px] font-normal text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tablet & Desktop always-open list */}
      <div className="hidden sm:block">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
          {title}
        </h2>
        <ul className="mt-4 space-y-2.5">
          {links.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-[13px] font-normal text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
