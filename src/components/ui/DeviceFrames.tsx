import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  children: ReactNode;
  url?: string;
  className?: string;
}

/**
 * Minimal dark-emerald/obsidian desktop browser frame preserving child image proportions.
 */
export function BrowserFrame({ children, url, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/12 bg-[#07110C] shadow-[0_24px_60px_rgba(0,0,0,0.5)]",
        className,
      )}
    >
      {/* Browser Chrome */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#0A1812] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/40" />
        </div>

        {url && (
          <div className="mx-auto flex max-w-xs flex-1 items-center justify-center rounded-md border border-white/8 bg-[#050706]/70 px-3 py-1 text-[11px] text-[#9fb3a7]">
            <span className="truncate">{url}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative w-full overflow-hidden bg-[#050706]">
        {children}
      </div>
    </div>
  );
}

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Sleek dark titanium smartphone frame preserving mobile screenshot aspect ratios.
 */
export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative mx-auto overflow-hidden rounded-[2rem] border-[3px] border-white/16 bg-[#07110C] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:rounded-[2.35rem] sm:p-2",
        className,
      )}
    >
      {/* Top Speaker / Dynamic Island Notch */}
      <div
        aria-hidden="true"
        className="mx-auto mb-1.5 h-3 w-16 rounded-full bg-[#050706] ring-1 ring-white/10 sm:mb-2 sm:h-3.5 sm:w-20"
      />

      {/* Screen */}
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#050706] sm:rounded-[1.8rem]">
        {children}
      </div>
    </div>
  );
}
