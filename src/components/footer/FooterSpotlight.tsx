"use client";

import { type ReactNode, useRef } from "react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

interface FooterSpotlightProps {
  children: ReactNode;
}

/**
 * Footer container with gentle ScrollTrigger reveal and static dark-green gradient.
 */
export function FooterSpotlight({ children }: FooterSpotlightProps) {
  const containerRef = useRef<HTMLElement>(null);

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

      ensureGsapRegistered();
      const targets = container.querySelectorAll("[data-footer-reveal]");
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/10 text-[#f3f6f4]"
      style={{
        background:
          "linear-gradient(160deg, #050706 0%, #071C13 52%, #0B2A1C 85%, #103B27 100%)",
      }}
    >
      {/* Subtle static ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.7) 0%, rgba(7, 28, 19, 0.2) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </footer>
  );
}
