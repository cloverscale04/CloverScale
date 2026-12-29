"use client";

import { useRef } from "react";
import { Check, FileCheck2, Inbox, Send, Video } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

const AFTER_SEND_STEPS = [
  {
    number: "01",
    eyebrow: "Step 1",
    title: "You send a brief",
    description:
      "Use the form, email, or WhatsApp. Share what you have: your problem, current platform, and rough budget and timeline.",
    points: ["A real person reads it", "No automated follow-up sequences"],
    icon: Send,
  },
  {
    number: "02",
    eyebrow: "Promptly reviewed",
    title: "We read your brief",
    description:
      "We review your project requirements directly. If it is a good fit, we reply with an honest initial assessment and a clear next step.",
    points: ["Direct, thoughtful response", "An honest fit check"],
    icon: Inbox,
  },
  {
    number: "03",
    eyebrow: "Next",
    title: "Discovery call or proposal",
    description:
      "For clear-scope projects we prepare a written proposal. For complex builds we schedule a focused discovery call to align on requirements.",
    points: ["Written proposal", "Focused discovery call"],
    icon: Video,
  },
  {
    number: "04",
    eyebrow: "Before work starts",
    title: "Clear scope agreed",
    description:
      "Deliverables, timeline, and expectations are agreed upfront before any work begins—transparent from day one with no surprises.",
    points: ["Clear milestone plan", "Aligned deliverables"],
    icon: FileCheck2,
  },
] as const;

/**
 * "What happens after you hit send" 4-step editorial section
 * with GSAP ScrollTrigger staggered cards and connector line.
 */
export function AfterSendSection() {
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

      const header = section.querySelector<HTMLElement>("[data-after-header]");
      const line = section.querySelector<HTMLElement>("[data-after-line]");
      const cards = section.querySelectorAll<HTMLElement>("[data-after-card]");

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

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: cards[0], start: "top 84%", once: true },
          },
        );
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: cards[0], start: "top 84%", once: true },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="after-send-heading"
      className="relative mt-20 border-t border-white/10 pt-16 sm:mt-24 sm:pt-20"
    >
      {/* Editorial Split Header */}
      <div
        data-after-header
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-emerald-400/80"
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300/85">
              After You Send
            </span>
          </div>
          <h2
            id="after-send-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.02em] text-white sm:text-3xl"
          >
            What happens{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              after you hit send.
            </span>
          </h2>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-[#9fb3a7] sm:text-[13px] lg:col-span-5 lg:justify-self-end">
          No sales scripts and no automated follow-up sequences. A real person
          reads your brief and replies with an honest view and a clear next
          step.
        </p>
      </div>

      {/* 4-Step Connected Cards */}
      <div className="relative mt-10">
        {/* Desktop subtle horizontal connector */}
        <div
          data-after-line
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px origin-left bg-gradient-to-r from-emerald-400/40 via-emerald-400/20 to-emerald-400/40 lg:block"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AFTER_SEND_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                data-after-card
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#071C13]/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/35 hover:bg-[#0B2A1C]/55 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-[#050706]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <span className="select-none text-2xl font-light tracking-tight text-white/12 transition-colors duration-300 group-hover:text-emerald-300/25">
                      {step.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300/85">
                    {step.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[15px] font-medium text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#9fb3a7]">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                  {step.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-[11px] text-[#c7d4cc]"
                    >
                      <Check
                        className="h-3 w-3 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
