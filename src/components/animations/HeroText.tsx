"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const HEADING_LINES = [
  "Build with vision.",
  "Grow with precision.",
  "Scale beyond expectation.",
] as const;

const TAGLINE_PHRASES = [
  "Technology with a purpose.",
  "Growth with a plan.",
  "Digital solutions made for what's next.",
] as const;

/**
 * Left-aligned hero typography with refined small editorial scale,
 * word-by-word heading reveal, and multi-stage tagline animation.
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
      const accentLine = container.querySelector<HTMLElement>("[data-hero-rule]");
      const phrases =
        container.querySelectorAll<HTMLElement>("[data-tagline-phrase]");

      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.04,
          ease: "power3.out",
        },
      );

      if (accentLine) {
        tl.fromTo(
          accentLine,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: "expo.out",
          },
          "-=0.25",
        );
      }

      if (phrases.length > 0) {
        tl.fromTo(
          phrases,
          {
            yPercent: 100,
            opacity: 0,
            filter: "blur(6px)",
            letterSpacing: "0.06em",
          },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            letterSpacing: "0.01em",
            duration: 0.75,
            stagger: 0.14,
            ease: "power3.out",
          },
          "-=0.38",
        );
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-end px-5 pb-12 pt-24 sm:items-center sm:px-8 sm:pb-0 sm:pt-16 lg:px-12 xl:px-16"
    >
      <div className="max-w-lg lg:max-w-xl">
        <h1 className="text-2xl font-normal leading-[1.2] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-3xl lg:text-[2.35rem]">
          {HEADING_LINES.map((line) => (
            <span key={line} className="block">
              {line.split(" ").map((word, idx, arr) => (
                <span
                  key={`${line}-${idx}`}
                  className="inline-block overflow-hidden align-bottom"
                >
                  <span
                    data-hero-word
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {idx < arr.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div
          data-hero-rule
          aria-hidden="true"
          className="mt-4 h-px w-24 origin-left bg-gradient-to-r from-emerald-400 via-emerald-300/50 to-transparent sm:mt-5"
        />

        <p className="mt-3.5 max-w-md text-xs font-light leading-relaxed tracking-[0.01em] text-emerald-50/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] sm:text-[13px] lg:text-sm">
          {TAGLINE_PHRASES.map((phrase, idx) => (
            <span
              key={phrase}
              className="inline-block overflow-hidden align-bottom"
            >
              <span
                data-tagline-phrase
                className="inline-block will-change-[transform,opacity,filter]"
              >
                {phrase}
                {idx < TAGLINE_PHRASES.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
