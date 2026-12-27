"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const HERO_LINES = [
  "Two Minds. One Vision.",
  "A World of Possibilities.",
] as const;

/**
 * Section 1 — Cinematic About Hero with brandlogo.png, emerald lighting,
 * and GSAP line-by-line editorial text reveal.
 */
export function AboutHero() {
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

      const logo = container.querySelector<HTMLElement>("[data-about-logo]");
      const lines = container.querySelectorAll<HTMLElement>("[data-about-line]");
      const copy = container.querySelectorAll<HTMLElement>("[data-about-copy]");

      const tl = gsap.timeline({ delay: 0.1 });

      if (logo) {
        tl.fromTo(
          logo,
          { y: -16, opacity: 0, scale: 0.92, rotateX: 10, transformPerspective: 900 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.72,
            ease: "power3.out",
          },
        );
      }

      tl.fromTo(
        lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.14,
          ease: "power3.out",
        },
        "-=0.3",
      );

      tl.fromTo(
        copy,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.12,
          ease: "power3.out",
        },
        "-=0.25",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-44"
      style={{
        background:
          "linear-gradient(175deg, #050706 0%, #071C13 55%, #050706 100%)",
      }}
    >
      {/* Subtle 3D perspective emerald lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-[440px] w-[780px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.85) 0%, rgba(16, 185, 129, 0.12) 45%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-400/25 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center sm:px-8">
        {/* Brand Emblem */}
        <div
          data-about-logo
          className="mx-auto inline-flex items-center justify-center rounded-2xl bg-white/95 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.4)] ring-1 ring-emerald-400/20"
        >
          <Image
            src="/images/about/brandlogo.png"
            alt="CloverScale"
            width={1248}
            height={832}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </div>

        {/* Main Editorial Heading */}
        <h1
          id="about-hero-heading"
          className="mx-auto mt-8 max-w-4xl text-3xl font-normal leading-[1.18] tracking-[-0.025em] text-white sm:text-4xl lg:text-[3.1rem]"
        >
          {HERO_LINES.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-about-line className="inline-block will-change-transform">
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* Supporting Story */}
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-[13px] font-normal leading-relaxed text-[#a9bdb2] sm:mt-8 sm:text-sm lg:text-[15px]">
          <p data-about-copy>
            CloverScale started with a simple belief: good ideas deserve more
            than just a place to begin. They deserve the right technology, the
            right thinking, and the right people to bring them to life.
          </p>
          <p data-about-copy>
            We are building a company where development, creativity, and digital
            growth come together to create what&apos;s next.
          </p>
        </div>
      </div>
    </section>
  );
}
