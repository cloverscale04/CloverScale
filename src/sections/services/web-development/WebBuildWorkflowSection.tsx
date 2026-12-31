"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { BUILD_LAUNCH_STAGES } from "@/data/webDevelopment";

export function WebBuildWorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeStage =
    BUILD_LAUNCH_STAGES[selectedIndex] ?? BUILD_LAUNCH_STAGES[0];

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-web-wf-reveal]"), {
        y: 22,
        opacity: 0,
        duration: 0.75,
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

  if (!activeStage) return null;

  return (
    <section
      id="web-build-workflow"
      ref={sectionRef}
      aria-labelledby="web-build-workflow-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-web-wf-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Plan 01 Workflow — Website Build &amp; Launch
            </p>
            <h2
              id="web-build-workflow-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              12-Stage Web Development Process
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            From discovery and UI approval to frontend build, optional
            backend/database integration, QA, hosting deployment, and handover.
          </p>
        </div>

        <div
          data-web-wf-reveal
          className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {BUILD_LAUNCH_STAGES.map((stage, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-[#5FE394]/50 bg-[#0B1E14] text-white shadow-[0_10px_30px_rgba(16,59,39,0.35)]"
                        : "border-white/8 bg-white/[0.02] text-[#A9C0B3] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        isSelected
                          ? "bg-[#5FE394] text-[#050706]"
                          : "bg-white/5 text-[#5FE394]"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="truncate text-sm font-medium">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="sticky top-28 rounded-3xl border border-white/12 bg-[#07130D]/90 p-6 backdrop-blur-md sm:p-8 lg:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="rounded-full border border-[#5FE394]/30 bg-[#5FE394]/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
                  Stage {activeStage.number} of 12
                </span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C2D5CB] sm:text-base">
                {activeStage.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {activeStage.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#DFECE4]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {activeStage.clarification && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#5FE394]/25 bg-[#0A1D13] p-4">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#C2D5CB]">
                    {activeStage.clarification}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
