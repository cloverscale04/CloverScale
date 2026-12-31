"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const HEADING_LINES = [
  "Digital Solutions.",
  "Built for What's Next.",
] as const;

/**
 * Services landing page hero with GSAP line-by-line heading reveal
 * and sequential supporting copy entrance.
 */
export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const eyebrow = section.querySelector<HTMLElement>("[data-svc-eyebrow]");
      const lines = section.querySelectorAll<HTMLElement>("[data-svc-line]");
      const rule = section.querySelector<HTMLElement>("[data-svc-rule]");
      const copy = section.querySelector<HTMLElement>("[data-svc-copy]");

      const tl = gsap.timeline({ delay: 0.1 });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        );
      }

      tl.fromTo(
        lines,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.12,
          ease: "power3.out",
        },
        "-=0.25",
      );

      if (rule) {
        tl.fromTo(
          rule,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.65, ease: "expo.out" },
          "-=0.25",
        );
      }

      if (copy) {
        tl.fromTo(
          copy,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
          "-=0.3",
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-hero-heading"
      className="relative z-10 pb-14 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <p
          data-svc-eyebrow
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-400/85"
        >
          Services
        </p>

        <h1
          id="services-hero-heading"
          className="mt-4 max-w-4xl text-3xl font-normal leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[3.15rem]"
        >
          {HEADING_LINES.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-svc-line className="inline-block will-change-transform">
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          data-svc-rule
          aria-hidden="true"
          className="mt-6 h-px w-28 origin-left bg-gradient-to-r from-emerald-400 via-emerald-300/40 to-transparent"
        />

        <p
          data-svc-copy
          className="mt-5 max-w-2xl text-[13px] font-normal leading-relaxed text-[#a9bdb2] sm:text-sm lg:text-[15px]"
        >
          From building digital products to creating growth opportunities, we
          bring technology, automation, and strategy together to help businesses
          move forward.
        </p>
      </div>
    </section>
  );
}
