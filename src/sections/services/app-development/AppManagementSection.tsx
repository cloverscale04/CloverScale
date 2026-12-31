"use client";

import { useRef } from "react";
import { Activity, Check, FileText, RefreshCw, XCircle } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  MANAGEMENT_SECTIONS,
  MONTHLY_REPORT_TEMPLATE,
  RELEASE_CYCLE_STEPS,
} from "@/data/appDevelopment";

const INCLUDED_ITEMS = [
  "Pre-onboarding codebase, SDK, and store compliance audit",
  "Bug triage, root-cause fixes, and regression verification",
  "Flutter, Dart, Android targetSdk, and Xcode SDK updates",
  "Backend API health checks and database backup verification",
  "Data Safety, PrivacyInfo.xcprivacy, and store listing updates",
  "Minor UI refinements, copy tweaks, and monthly health report",
];

const EXCLUDED_ITEMS = [
  "Major new feature modules or multi-screen new workflows",
  "Complete UI/UX redesigns or brand overhauls",
  "Building separate new backend platforms from scratch",
  "Paid user acquisition, ad spend, or external marketing campaigns",
  "Third-party hosting, Firebase/AWS usage, AI tokens, and store fees",
  "Unconfigured 24/7 NOC coverage or guaranteed store review timelines",
];

export function AppManagementSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-mgmt-reveal]"), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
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
      id="app-management-evolution"
      ref={sectionRef}
      aria-labelledby="app-management-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-mgmt-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Part 02 — App Management & Evolution Plan (₹5,999 / month)
            </p>
            <h2
              id="app-management-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              14-Pillar Post-Launch Stewardship for Existing Apps
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Every existing app starts with a technical audit before onboarding—so
            OS upgrades, crash triage, backend health, and store compliance stay
            predictable month after month.
          </p>
        </div>

        {/* 14 Management Pillars Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {MANAGEMENT_SECTIONS.map((pillar) => (
            <article
              key={pillar.number}
              data-mgmt-reveal
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#5FE394]/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#5FE394]">
                    PILLAR {pillar.number}
                  </span>
                  <Activity className="h-4 w-4 text-[#5FE394]/70" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA] sm:text-sm">
                  {pillar.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D6E6DC]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5FE394]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {pillar.boundaryNote && (
                <p className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3 text-[11px] leading-relaxed text-[#9DB8AA]">
                  {pillar.boundaryNote}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* 10-Step Release Cycle */}
        <div
          data-mgmt-reveal
          className="mt-12 rounded-3xl border border-white/10 bg-[#07130D]/80 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Controlled 10-Step Update & Release Cycle
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RELEASE_CYCLE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/8 bg-black/35 p-4"
              >
                <span className="text-xs font-semibold text-[#5FE394]">
                  {item.step}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9DB8AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Report Template & Included vs Excluded Matrix */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div
            data-mgmt-reveal
            className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Monthly Health Report Structure
            </div>
            <div className="mt-5 space-y-4">
              {MONTHLY_REPORT_TEMPLATE.map((group) => (
                <div
                  key={group.section}
                  className="rounded-2xl border border-white/8 bg-black/30 p-4"
                >
                  <h3 className="text-sm font-semibold text-white">
                    {group.section}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {group.metricsIncluded.map((metric) => (
                      <li
                        key={metric}
                        className="text-xs text-[#B5CBBE]"
                      >
                        • {metric}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            data-mgmt-reveal
            className="grid gap-6 sm:grid-cols-2 lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#5FE394]/25 bg-[#08170F] p-6 sm:p-8">
              <h3 className="font-heading text-lg font-semibold text-white">
                Included in Management Plan
              </h3>
              <ul className="mt-4 space-y-3">
                {INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8E7DE] sm:text-sm"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
              <h3 className="font-heading text-lg font-semibold text-white">
                Excluded / Scoped Separately
              </h3>
              <ul className="mt-4 space-y-3">
                {EXCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A9C0B3] sm:text-sm"
                  >
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-white/40"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
