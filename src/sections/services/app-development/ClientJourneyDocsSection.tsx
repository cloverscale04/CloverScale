"use client";

import { useRef, useState } from "react";
import { CheckSquare, ChevronDown, Compass, FileText } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  CLIENT_JOURNEY_STEPS,
  PROJECT_DOCUMENTS,
  type ClientJourneyStep,
  type ProjectDocumentItem,
} from "@/data/appDevelopment";

const JOURNEY_PHASES: Array<"All" | ClientJourneyStep["phase"]> = [
  "All",
  "Pre-Build",
  "Design & Build",
  "Testing & Release",
  "Post-Launch",
];

const DOC_CATEGORIES: Array<"All" | ProjectDocumentItem["category"]> = [
  "All",
  "Planning",
  "Design & Tech",
  "QA & Release",
  "Handover & Support",
];

export function ClientJourneyDocsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhase, setActivePhase] =
    useState<(typeof JOURNEY_PHASES)[number]>("All");
  const [activeDocCategory, setActiveDocCategory] =
    useState<(typeof DOC_CATEGORIES)[number]>("All");
  const [openDocNumber, setOpenDocNumber] = useState<string>("01");

  const filteredJourney =
    activePhase === "All"
      ? CLIENT_JOURNEY_STEPS
      : CLIENT_JOURNEY_STEPS.filter((s) => s.phase === activePhase);

  const filteredDocs =
    activeDocCategory === "All"
      ? PROJECT_DOCUMENTS
      : PROJECT_DOCUMENTS.filter((d) => d.category === activeDocCategory);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-journey-reveal]"), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-docs-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-journey-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Client Journey & Documentation
            </p>
            <h2
              id="journey-docs-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              16-Step Client Journey & 15 Project Documents
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Know exactly what happens from first call to post-launch handover,
            and what each project document covers along the way.
          </p>
        </div>

        {/* 16-Step Client Journey */}
        <div data-journey-reveal className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Client Journey (Steps 01–16)
            </div>
            <div className="flex flex-wrap gap-2">
              {JOURNEY_PHASES.map((phase) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setActivePhase(phase)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activePhase === phase
                      ? "bg-[#5FE394] text-[#050706]"
                      : "border border-white/12 bg-white/[0.02] text-[#B5CBBE] hover:text-white"
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredJourney.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#5FE394]">
                      STEP {item.step}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#9DB8AA]">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-base font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 space-y-2.5 border-t border-white/8 pt-3 text-xs">
                  <p className="text-[#D6E6DC]">
                    <span className="font-medium text-[#5FE394]">Client: </span>
                    {item.clientAction}
                  </p>
                  <p className="text-[#9DB8AA]">
                    <span className="font-medium text-white/80">
                      CloverScale:{" "}
                    </span>
                    {item.cloverScaleAction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 15 Project Documents & Checklists */}
        <div
          data-journey-reveal
          className="mt-14 rounded-3xl border border-white/10 bg-[#07130D]/80 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Project Documentation & Checklists (15 Artifacts)
            </div>
            <div className="flex flex-wrap gap-2">
              {DOC_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveDocCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeDocCategory === cat
                      ? "bg-[#5FE394] text-[#050706]"
                      : "border border-white/12 bg-black/30 text-[#B5CBBE] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {filteredDocs.map((doc) => {
              const isOpen = openDocNumber === doc.number;
              return (
                <div
                  key={doc.number}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#5FE394]/40 bg-black/45"
                      : "border-white/8 bg-black/25 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDocNumber(isOpen ? "" : doc.number)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-semibold text-[#5FE394]">
                        {doc.number}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {doc.name}
                        </p>
                        <p className="text-[11px] text-[#8DA899]">
                          {doc.category}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9DB8AA] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#5FE394]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/8 px-4 pb-4 pt-3">
                      <p className="text-xs leading-relaxed text-[#C2D5CB]">
                        {doc.purpose}
                      </p>
                      <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                        {doc.checklist.map((checkItem) => (
                          <div
                            key={checkItem}
                            className="flex items-center gap-2 text-xs text-[#DFECE4]"
                          >
                            <CheckSquare
                              className="h-3.5 w-3.5 shrink-0 text-[#5FE394]"
                              aria-hidden="true"
                            />
                            <span>{checkItem}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
