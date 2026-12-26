"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const HEADING_LINES = [
  "Build with vision.",
  "Grow with precision.",
  "Scale beyond expectation.",
] as const;

const SUPPORTING_TAGLINE =
  "Technology with a purpose. Growth with a plan. Digital solutions made for what's next.";

/**
 * Left-aligned hero typography with refined GSAP word-by-word masked reveal
 * and sequential supporting tagline entrance.
 */
export function HeroText() {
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

      const words = container.querySelectorAll<HTMLElement>("[data-hero-word]");
      const tagline = container.querySelector<HTMLElement>("[data-hero-tagline]");

      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.045,
          ease: "power3.out",
        },
      );

      if (tagline) {
        tl.fromTo(
          tagline,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.22",
        );
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-4 pb-12 pt-24 sm:items-center sm:px-8 sm:pb-0 sm:pt-16"
    >
      <div className="max-w-xl lg:max-w-2xl">
        <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[3.25rem]">
          {HEADING_LINES.map((line) => (
            <span key={line} className="block">
              {line.split(" ").map((word, idx, arr) => (
                <span
                  key={`${line}-${idx}`}
                  className="inline-block overflow-hidden align-bottom"
                >
                  <span data-hero-word className="inline-block will-change-transform">
                    {word}
                    {idx < arr.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p
          data-hero-tagline
          className="mt-4 max-w-lg text-sm leading-relaxed text-emerald-50/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] sm:mt-5 sm:text-base lg:text-lg"
        >
          {SUPPORTING_TAGLINE}
        </p>
      </div>
    </div>
  );
}
