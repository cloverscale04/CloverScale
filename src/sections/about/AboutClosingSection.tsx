"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

/**
 * Section 7 — Closing Section with CloverScale brand emblem and Contact Us CTA.
 */
export function AboutClosingSection() {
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

      ensureGsapRegistered();

      const items = section.querySelectorAll<HTMLElement>("[data-closing-item]");
      gsap.fromTo(
        items,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 82%", once: true },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-closing-heading"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-28 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #071C13 55%, #050706 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.8) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-8">
        <div
          data-closing-item
          className="mx-auto inline-flex items-center justify-center rounded-2xl bg-white/95 px-4 py-2 shadow-lg ring-1 ring-emerald-400/20"
        >
          <Image
            src="/images/about/brandlogo.png"
            alt="CloverScale"
            width={1248}
            height={832}
            className="h-10 w-auto object-contain sm:h-12"
          />
        </div>

        <h2
          id="about-closing-heading"
          data-closing-item
          className="mt-7 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.2rem]"
        >
          Build with vision. Grow with precision. Scale beyond expectation.
        </h2>

        <p
          data-closing-item
          className="mx-auto mt-4 max-w-lg text-[13px] leading-relaxed text-[#a9bdb2] sm:text-sm"
        >
          Technology with a purpose. Growth with a plan. Digital solutions made
          for what&apos;s next.
        </p>

        <div data-closing-item className="mt-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600 px-6 py-3 text-[13px] font-normal text-white shadow-[0_10px_28px_rgba(16,185,129,0.22)] transition-all duration-200 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <span>Contact Us</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
