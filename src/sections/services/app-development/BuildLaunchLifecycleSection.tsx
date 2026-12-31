"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Code2, Cpu, FileCheck2, ShieldAlert } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { BUILD_LIFECYCLE_STAGES } from "@/data/appDevelopment";

export function BuildLaunchLifecycleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeStage =
    BUILD_LIFECYCLE_STAGES[selectedIndex] ?? BUILD_LIFECYCLE_STAGES[0];

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-lifecycle-reveal]"), {
        y: 24,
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
      id="build-launch-lifecycle"
      ref={sectionRef}
      aria-labelledby="build-lifecycle-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-lifecycle-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Part 01 — Build & Launch Plan
            </p>
            <h2
              id="build-lifecycle-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              15-Stage Cross-Platform Development Lifecycle
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Every new application moves through 15 sequential stages—from
            requirement discovery and Figma approval to Flutter engineering,
            backend security, store packaging, and source handover.
          </p>
        </div>

        <div
          data-lifecycle-reveal
          className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: Interactive Stage Rail */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {BUILD_LIFECYCLE_STAGES.map((stage, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-[#5FE394]/50 bg-[#0B1E14] text-white shadow-[0_10px_30px_rgba(16,59,39,0.35)]"
                        : "border-white/8 bg-white/[0.02] text-[#A9C0B3] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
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
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Stage Deep-Dive */}
          <div className="lg:col-span-7">
            <div className="sticky top-28 rounded-3xl border border-white/12 bg-[#07130D]/90 p-6 backdrop-blur-md sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <span className="rounded-full border border-[#5FE394]/30 bg-[#5FE394]/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
                  Stage {activeStage.number} of 15
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A9C0B3]">
                  <FileCheck2 className="h-4 w-4 text-[#5FE394]" aria-hidden="true" />
                  Deliverable: {activeStage.deliverable}
                </span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C2D5CB] sm:text-base">
                {activeStage.summary}
              </p>

              <div className="mt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8DA899]">
                  What Happens in This Stage
                </p>
                <ul className="mt-4 space-y-3">
                  {activeStage.keyActivities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#DFECE4]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeStage.toolsAndStack && activeStage.toolsAndStack.length > 0 && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8DA899]">
                    Primary Tools & Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeStage.toolsAndStack.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-[#D8E7DE]"
                      >
                        <Code2 className="h-3 w-3 text-[#5FE394]" aria-hidden="true" />
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeStage.technicalNote && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#5FE394]/25 bg-[#0A1D13] p-4">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#C2D5CB]">
                    {activeStage.technicalNote}
                  </p>
                </div>
              )}

              {/* Architecture & AI Security Highlight */}
              <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5FE394]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    AI Proxy Security Flow
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA]">
                    Flutter App → Secure Backend → AI Provider → Backend
                    Validation → Flutter App. Secret AI keys never live in the
                    mobile binary.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5FE394]">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    Platform Reality Check
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA]">
                    Google Play requires `.aab` packaging and current `targetSdk`
                    levels; iOS release archiving requires macOS and Xcode.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
