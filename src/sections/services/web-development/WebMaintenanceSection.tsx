"use client";

import { useRef } from "react";
import { Check, Lock, UserCheck, Wrench, XCircle } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  CLIENT_RESPONSIBILITIES,
  MAINTENANCE_EXCLUDED,
  MAINTENANCE_INCLUDED,
  MAINTENANCE_STAGES,
} from "@/data/webDevelopment";

export function WebMaintenanceSection() {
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

      gsap.from(root.querySelectorAll("[data-web-maint-reveal]"), {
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
      id="web-maintenance-workflow"
      ref={sectionRef}
      aria-labelledby="web-maint-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-web-maint-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Plan 02 Workflow — Website Management &amp; Maintenance (₹1,999 /
              month)
            </p>
            <h2
              id="web-maint-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              9-Stage Ongoing Maintenance &amp; Client Responsibilities
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Focused care for existing live websites—not a redevelopment
            package or unlimited development hours.
          </p>
        </div>

        {/* 9 Maintenance Stages */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_STAGES.map((stage) => (
            <article
              key={stage.number}
              data-web-maint-reveal
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.025] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#5FE394]">
                    STAGE {stage.number}
                  </span>
                  <Wrench
                    className="h-4 w-4 text-[#5FE394]/70"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA]">
                  {stage.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                  {stage.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D6E6DC]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5FE394]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {stage.clarification && (
                <p className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3 text-[11px] leading-relaxed text-[#9DB8AA]">
                  {stage.clarification}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Included vs Excluded Maintenance Scope */}
        <div
          data-web-maint-reveal
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-3xl border border-[#5FE394]/25 bg-[#08170F] p-6 sm:p-8">
            <h3 className="font-heading text-lg font-semibold text-white">
              Included in ₹1,999/month Maintenance
            </h3>
            <ul className="mt-4 space-y-2.5">
              {MAINTENANCE_INCLUDED.map((item) => (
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
              Not Included in Maintenance
            </h3>
            <ul className="mt-4 space-y-2.5">
              {MAINTENANCE_EXCLUDED.map((item) => (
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

        {/* Client Responsibilities */}
        <div
          data-web-maint-reveal
          className="mt-8 grid gap-6 rounded-3xl border border-white/10 bg-[#07130D]/80 p-6 sm:p-8 lg:grid-cols-2"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Client Business &amp; Content Inputs
            </div>
            <ul className="mt-4 space-y-2.5">
              {CLIENT_RESPONSIBILITIES.businessAndContent.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D6E6DC] sm:text-sm"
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

          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Technical Access &amp; Security Boundary
            </div>
            <ul className="mt-4 space-y-2.5">
              {CLIENT_RESPONSIBILITIES.technicalRequirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D6E6DC] sm:text-sm"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE394]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#8DA899]">
              Timelines depend on timely client content delivery, feedback, and
              approvals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
