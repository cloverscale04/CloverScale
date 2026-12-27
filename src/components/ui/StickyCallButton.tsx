import Link from "next/link";
import { Phone } from "lucide-react";

/**
 * Sticky bottom-right call icon (phone shape only, no circle container) linking to /call.
 */
export function StickyCallButton() {
  return (
    <Link
      href="/call"
      aria-label="Call Us"
      title="Call Us"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center text-emerald-400 drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-110 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-lg sm:bottom-6 sm:right-6"
    >
      <Phone className="h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
    </Link>
  );
}
