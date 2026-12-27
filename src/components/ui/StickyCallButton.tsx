import Link from "next/link";
import { Phone } from "lucide-react";

/**
 * Sticky bottom-right call icon button linking to /call.
 */
export function StickyCallButton() {
  return (
    <Link
      href="/call"
      aria-label="Call Us"
      title="Call Us"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-[#071C13]/85 text-emerald-300 shadow-[0_8px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:border-emerald-400/60 hover:bg-[#103B27] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:bottom-6 sm:right-6"
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
    </Link>
  );
}
