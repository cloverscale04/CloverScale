"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Globe,
  Layers,
  ShieldCheck,
  Wrench,
  XCircle,
} from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  BUILD_STANDARD_DELIVERABLES,
  BUILD_STANDARD_EXCLUSIONS,
  WEB_COMMERCIAL_CONDITIONS,
  WEB_DEV_PLANS,
  type WebPlanSummary,
} from "@/data/webDevelopment";

export function WebDevPlansSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePlanId, setActivePlanId] =
    useState<WebPlanSummary["id"]>("build-launch");

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-web-plan-reveal]"), {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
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
      aria-labelledby="web-plans-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-web-plan-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Full-Stack Web Development
            </p>
            <h2
              id="web-plans-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              Two Distinct Plans: New Website Build or Ongoing Maintenance
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Start from scratch with our 12-working-day Website Build &amp;
            Launch package, or keep an existing live website healthy with our
            monthly Management &amp; Maintenance plan.
          </p>
        </div>

        {/* Plan Focus Toggle */}
        <div
          data-web-plan-reveal
          className="mt-8 inline-flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Highlight Web Development Plan"
        >
          {WEB_DEV_PLANS.map((plan) => {
            const isActive = activePlanId === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePlanId(plan.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 sm:text-sm ${
                  isActive
                    ? "bg-[#5FE394] text-[#050706] shadow-[0_0_24px_rgba(95,227,148,0.28)]"
                    : "text-[#B5CBBE] hover:text-white"
                }`}
              >
                {plan.badge}: {plan.name}
              </button>
            );
          })}
        </div>

        {/* Dual Plan Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {WEB_DEV_PLANS.map((plan) => {
            const isFocused = activePlanId === plan.id;
            const Icon = plan.id === "build-launch" ? Globe : Wrench;

            return (
              <article
                key={plan.id}
                data-web-plan-reveal
                onMouseEnter={() => setActivePlanId(plan.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-500 sm:p-8 lg:p-10 ${
                  isFocused
                    ? "border-[#5FE394]/45 bg-[#0A1811]/90 shadow-[0_24px_70px_rgba(16,59,39,0.45)]"
                    : "border-white/10 bg-white/[0.025] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#5FE394]/25 bg-[#5FE394]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5FE394]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {plan.badge}
                    </span>
                    <span className="text-xs text-[#9DB8AA]">
                      {plan.billingCycle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5FE394]">{plan.tagline}</p>

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-white/10 py-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8DA899]">
                        Approved Price
                      </span>
                      <span className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                        {plan.price}
                      </span>
                    </div>
                    <div className="sm:border-l sm:border-white/10 sm:pl-4">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8DA899]">
                        Timeline / Workflow
                      </span>
                      <span className="text-sm font-medium text-[#D8E7DE]">
                        {plan.timelineOrCadence}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#C2D5CB]">
                    {plan.summary}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8DA899]">
                        Who This Is For
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#DFECE4]">
                        {plan.audience}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8DA899]">
                        Problem Solved
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#DFECE4]">
                        {plan.problemSolved}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#D6E6DC]"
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

                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="space-y-2">
                    {plan.commercialNotes.map((note) => (
                      <p
                        key={note}
                        className="text-xs leading-relaxed text-[#9DB8AA]"
                      >
                        • {note}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=fullstack-web-development&plan=${plan.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#5FE394] px-5 py-2.5 text-sm font-medium text-[#050706] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#76ECA5]"
                    >
                      {plan.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={
                        plan.id === "build-launch"
                          ? "#web-build-workflow"
                          : "#web-maintenance-workflow"
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#D6E6DC] transition-colors hover:border-[#5FE394]/40 hover:text-white sm:text-sm"
                    >
                      <Layers
                        className="h-3.5 w-3.5 text-[#5FE394]"
                        aria-hidden="true"
                      />
                      View Workflow
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Standard ₹9,999 Package: Included vs Exclusions */}
        <div
          data-web-plan-reveal
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-3xl border border-[#5FE394]/25 bg-[#08170F] p-6 sm:p-8">
            <h3 className="font-heading text-lg font-semibold text-white">
              Included in Standard ₹9,999 Build &amp; Launch Scope
            </h3>
            <p className="mt-1 text-xs text-[#9DB8AA]">
              Designed for business and informational websites up to 5 agreed
              pages.
            </p>
            <ul className="mt-4 space-y-2.5">
              {BUILD_STANDARD_DELIVERABLES.map((item) => (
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
              Excluded from Standard ₹9,999 Package (Quoted Separately)
            </h3>
            <p className="mt-1 text-xs text-[#9DB8AA]">
              Advanced applications, backends, and third-party subscriptions are
              scoped separately.
            </p>
            <ul className="mt-4 space-y-2.5">
              {BUILD_STANDARD_EXCLUSIONS.map((item) => (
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

        {/* Commercial Conditions Strip */}
        <div
          data-web-plan-reveal
          className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Commercial Terms, Payment Schedule &amp; Warranty
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {WEB_COMMERCIAL_CONDITIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/8 bg-[#07110C]/80 p-4"
              >
                <h3 className="text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA]">
                  {item.detail}
                </p>
                {item.note && (
                  <p className="mt-2 text-[11px] leading-relaxed text-[#5FE394]/90">
                    {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
