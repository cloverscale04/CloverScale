"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Search,
  Wrench,
} from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  TECHNICAL_GLOSSARY,
  TROUBLESHOOTING_ITEMS,
  type GlossaryTerm,
} from "@/data/appDevelopment";

const GLOSSARY_CATEGORIES: Array<"All" | GlossaryTerm["category"]> = [
  "All",
  "Cross-Platform",
  "Architecture & Backend",
  "Stores & Release",
  "Security & Ops",
];

export function TechnicalKnowledgeBaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<(typeof GLOSSARY_CATEGORIES)[number]>("All");
  const [openTroubleIndex, setOpenTroubleIndex] = useState<number | null>(0);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTerms = TECHNICAL_GLOSSARY.filter((item) => {
    const matchesCat =
      activeCategory === "All" || item.category === activeCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      item.term.toLowerCase().includes(normalizedQuery) ||
      item.plainMeaning.toLowerCase().includes(normalizedQuery) ||
      item.whyItMatters.toLowerCase().includes(normalizedQuery)
    );
  });

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-kb-reveal]"), {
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
      aria-labelledby="tech-kb-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-kb-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Technical Knowledge & Operational Guidance
            </p>
            <h2
              id="tech-kb-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              27 Mobile Engineering Terms & Troubleshooting Guide
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            Plain-language explanations of the architecture, store packaging,
            security, and compliance terms used across our mobile projects.
          </p>
        </div>

        {/* Search + Category Filter */}
        <div
          data-kb-reveal
          className="mt-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8DA899]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 27 terms (e.g. AAB, Xcode, RBAC)..."
              aria-label="Search mobile engineering terms"
              className="w-full rounded-full border border-white/12 bg-black/40 py-2.5 pl-10 pr-4 text-xs text-white placeholder-[#7B9587] outline-none transition-colors focus:border-[#5FE394]/60 sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {GLOSSARY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-[#5FE394] text-[#050706]"
                    : "border border-white/12 bg-black/30 text-[#B5CBBE] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary Cards */}
        <div
          data-kb-reveal
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredTerms.map((item) => (
            <article
              key={item.term}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#5FE394]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-2.5 font-heading text-base font-semibold text-white">
                  {item.term}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D6E6DC]">
                  {item.plainMeaning}
                </p>
              </div>
              <p className="mt-4 border-t border-white/8 pt-3 text-xs leading-relaxed text-[#9DB8AA]">
                <span className="font-medium text-[#5FE394]">Why it matters: </span>
                {item.whyItMatters}
              </p>
            </article>
          ))}
        </div>

        {filteredTerms.length === 0 && (
          <p className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6 text-center text-sm text-[#9DB8AA]">
            No matching glossary terms found. Try clearing your search filter.
          </p>
        )}

        {/* Common Troubleshooting Guide */}
        <div
          data-kb-reveal
          className="mt-12 rounded-3xl border border-white/10 bg-[#07130D]/85 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            Operational Troubleshooting Reference
          </div>
          <div className="mt-5 space-y-3">
            {TROUBLESHOOTING_ITEMS.map((item, idx) => {
              const isOpen = openTroubleIndex === idx;
              return (
                <div
                  key={item.issue}
                  className="rounded-2xl border border-white/10 bg-black/35"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenTroubleIndex(isOpen ? null : idx)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white">
                      {item.issue}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9DB8AA] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#5FE394]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="grid gap-4 border-t border-white/8 p-4 text-xs sm:grid-cols-2">
                      <div>
                        <p className="font-medium uppercase tracking-wider text-[#8DA899]">
                          Likely Cause
                        </p>
                        <p className="mt-1.5 leading-relaxed text-[#C2D5CB]">
                          {item.likelyCause}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium uppercase tracking-wider text-[#5FE394]">
                          Resolution Path
                        </p>
                        <p className="mt-1.5 leading-relaxed text-[#DFECE4]">
                          {item.resolutionPath}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          data-kb-reveal
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#5FE394]/30 bg-gradient-to-br from-[#0A1E14] to-[#050807] p-6 sm:flex-row sm:items-center sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Ready to Start?
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
              Launch a New App or Onboard Your Existing Codebase
            </h3>
            <p className="mt-2 text-sm text-[#B5CBBE]">
              Share your app requirements for a Build & Launch proposal, or
              request a technical audit for the App Management & Evolution Plan.
            </p>
          </div>
          <Link
            href="/contact?service=app-development"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#5FE394] px-6 py-3 text-sm font-medium text-[#050706] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#76ECA5]"
          >
            Start App Enquiry
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
