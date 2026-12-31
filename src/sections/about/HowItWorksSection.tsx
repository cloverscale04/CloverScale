"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    step: "01",
    title: "Understanding",
    description:
      "We listen first—unpacking your product goals, audience, and where technology or marketing can create real leverage.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Development, AI capabilities, and growth strategy are mapped into one clear architecture before a line of code ships.",
  },
  {
    step: "03",
    title: "Building",
    description:
      "We engineer interfaces, full-stack systems, and storefronts with clean execution and attention to every interaction.",
  },
  {
    step: "04",
    title: "Growth",
    description:
      "Launch is the starting line—connecting performance marketing, social presence, and organic search to scale forward.",
  },
] as const;

/**
 * Section 6 — How CloverScale Works.
 * ScrollTrigger-driven 4-stage progression with animated connecting line and cloverscale.jpeg.
 */
export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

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

      const progressLine = section.querySelector<HTMLElement>(
        "[data-progress-line]",
      );
      const stageEls = section.querySelectorAll<HTMLElement>("[data-stage-item]");
      const visual = section.querySelector<HTMLElement>("[data-how-visual]");

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          },
        );
      }

      stageEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 68%",
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });

      if (visual) {
        gsap.fromTo(
          visual,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: visual, start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          visual,
          { y: 14 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: visual,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#050706] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/85">
            How CloverScale Works
          </p>
          <h2
            id="how-heading"
            className="mt-3 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl"
          >
            Different Strengths. One Shared Direction.
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]">
            Instead of separating engineering from marketing, CloverScale brings
            product development, AI, and digital growth into one cohesive flow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Interactive Scroll-Progressed Timeline */}
          <div className="relative pl-7 lg:col-span-5">
            {/* Background track line */}
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-2.5 top-3 w-px bg-white/10"
            />
            {/* Animated emerald progress line */}
            <div
              data-progress-line
              aria-hidden="true"
              className="absolute bottom-3 left-2.5 top-3 w-px origin-top bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-300"
            />

            <div className="space-y-5">
              {STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    data-stage-item
                    onClick={() => setActiveStage(idx)}
                    className={cn(
                      "group relative block w-full rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                      isActive
                        ? "border-emerald-400/35 bg-[#0B2A1C]/60"
                        : "border-white/8 bg-[#071C13]/25 hover:border-emerald-400/20",
                    )}
                  >
                    {/* Node dot on the timeline */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[23px] top-6 h-2.5 w-2.5 rounded-full border transition-colors duration-300",
                        isActive
                          ? "border-emerald-300 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]"
                          : "border-white/25 bg-[#050706]",
                      )}
                    />
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-medium text-emerald-300/85">
                        {stage.step}
                      </span>
                      <h3 className="text-sm font-medium text-white">
                        {stage.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9fb3a7]">
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layered Visual */}
          <div className="lg:col-span-7">
            <div
              data-how-visual
              className="overflow-hidden rounded-2xl border border-white/12 bg-[#07110C] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              <Image
                src="/images/about/cloverscale.jpeg"
                alt="CloverScale full-stack engineering and growth workflow"
                width={1600}
                height={900}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
