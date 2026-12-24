"use client";

import Image from "next/image";
import Link from "next/link";

/**
 * 3D rotating cut-out logo for the dark footer.
 * Uses logo-transparent.png with silhouette-following drop-shadow
 * and dual-sided 3D faces so the wordmark stays legible throughout the 360° spin.
 */
export function FooterLogo3D() {
  return (
    <Link
      href="/"
      aria-label="CloverScale Home"
      className="group relative inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-full"
      style={{ perspective: "900px" }}
    >
      {/* Soft ambient radial aura behind the cut-out shape (no rectangle/square) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(16,185,129,0.22) 45%, transparent 72%)",
        }}
      />

      <span className="footer-logo-3d relative block h-20 w-30 sm:h-24 sm:w-36">
        {/* Front face */}
        <span
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "translateZ(2px)",
          }}
        >
          <Image
            src="/images/brand/logo-transparent.png"
            alt="CloverScale"
            width={1248}
            height={832}
            className="h-full w-auto object-contain [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.95))_drop-shadow(0_0_12px_rgba(52,211,153,0.45))]"
          />
        </span>

        {/* Back face (rotated 180° so logo is never mirrored during 360° 3D spin) */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(2px)",
          }}
        >
          <Image
            src="/images/brand/logo-transparent.png"
            alt=""
            width={1248}
            height={832}
            className="h-full w-auto object-contain [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.95))_drop-shadow(0_0_12px_rgba(52,211,153,0.45))]"
          />
        </span>
      </span>
    </Link>
  );
}
