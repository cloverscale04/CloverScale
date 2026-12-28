"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Lightweight, atmospheric GSAP-animated liquid-light backdrop
 * using soft blurred deep-green and obsidian radial fields.
 */
export function LiquidEmeraldBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const blobA = container.querySelector<HTMLElement>("[data-liquid-a]");
      const blobB = container.querySelector<HTMLElement>("[data-liquid-b]");
      const blobC = container.querySelector<HTMLElement>("[data-liquid-c]");

      if (blobA) {
        gsap.to(blobA, {
          xPercent: 16,
          yPercent: 10,
          scale: 1.12,
          duration: 14,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      if (blobB) {
        gsap.to(blobB, {
          xPercent: -18,
          yPercent: -12,
          scale: 1.16,
          duration: 18,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      if (blobC) {
        gsap.to(blobC, {
          xPercent: 12,
          yPercent: -14,
          rotate: 12,
          duration: 20,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050706]"
    >
      {/* Top-left deep emerald field */}
      <div
        data-liquid-a
        className="absolute -left-1/4 -top-24 h-[520px] w-[720px] rounded-full opacity-55 blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.72) 0%, rgba(7, 28, 19, 0.35) 48%, transparent 74%)",
        }}
      />

      {/* Mid-right subtle luminous emerald energy */}
      <div
        data-liquid-b
        className="absolute -right-1/4 top-1/3 h-[560px] w-[760px] rounded-full opacity-45 blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(11, 42, 28, 0.55) 45%, transparent 75%)",
        }}
      />

      {/* Lower ambient dark-green glow */}
      <div
        data-liquid-c
        className="absolute -bottom-32 left-1/4 h-[480px] w-[680px] rounded-full opacity-50 blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(7, 28, 19, 0.85) 0%, rgba(16, 59, 39, 0.32) 50%, transparent 76%)",
        }}
      />
    </div>
  );
}
