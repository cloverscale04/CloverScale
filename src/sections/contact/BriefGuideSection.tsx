"use client";

import { useRef } from "react";
import {
  CalendarClock,
  Layers,
  Link2,
  ShoppingBag,
  Target,
  Wallet,
} from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

const BRIEF_ITEMS = [
  {
    number: "01",
    title: "What you build or sell",
    description:
      "Your brand, what you offer, and your current website or app link, if you have one.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "The problem to solve",
    description:
      "What is not working today, or what you want to launch. One or two sentences is enough to start.",
    icon: Target,
  },
  {
    number: "03",
    title: "Rough scope",
    description:
      "Key features, number of pages, integrations you need (payments, shipping, CRM, WhatsApp), or target platforms.",
    icon: Layers,
  },
  {
    number: "04",
    title: "A budget range",
    description:
      "A rough range helps us suggest the right scope. If your budget and scope do not match, we say so upfront.",
    icon: Wallet,
  },
  {
    number: "05",
    title: "Your timeline",
    description:
      "A launch date or campaign window you are working towards, and whether that date is fixed or flexible.",
    icon: CalendarClock,
  },
  {
    number: "06",
    title: "Examples you like",
    description:
      "Links to stores, sites, apps, or campaigns you admire, and a short line on what you like about each.",
    icon: Link2,
  },
] as const;

/**
 * "What to include in your brief" 6-card editorial grid
 * styled in CloverScale's dark-emerald glass theme with GSAP ScrollTrigger.
 */
export function BriefGuideSection() {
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

      const header = section.querySelector<HTMLElement>("[data-brief-header]");
      const cards = section.querySelectorAll<HTMLElement>("[data-brief-card]");

      if (header) {
        gsap.fromTo(
          header,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: header, start: "top 86%", once: true },
          },
        );
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: cards[0], start: "top 85%", once: true },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brief-guide-heading"
      className="relative mt-20 border-t border-white/10 pt-16 sm:mt-24 sm:pt-20"
    >
      <div data-brief-header className="max-w-2xl">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-emerald-400/80"
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300/85">
            A Useful Brief
          </span>
        </div>

        <h2
          id="brief-guide-heading"
          className="mt-3 text-2xl font-normal leading-tight tracking-[-0.02em] text-white sm:text-3xl"
        >
          What to include{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
            in your brief.
          </span>
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {BRIEF_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.number}
              data-brief-card
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#071C13]/35 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-[#0B2A1C]/50"
            >
              {/* Subtle top-right emerald glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-400/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-[#050706]/70 text-emerald-300 transition-colors duration-300 group-hover:border-emerald-400/50 group-hover:bg-emerald-500/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="select-none text-2xl font-light tracking-tight text-white/12 transition-colors duration-300 group-hover:text-emerald-300/25">
                  {item.number}
                </span>
              </div>

              <h3 className="relative mt-5 text-[15px] font-medium text-white">
                {item.title}
              </h3>

              <p className="relative mt-2 text-xs leading-relaxed text-[#9fb3a7]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
