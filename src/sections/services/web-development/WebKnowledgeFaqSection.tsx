"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, HelpCircle } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  WEB_CONCEPTS_EXPLAINED,
  WEB_CUSTOMER_FAQS,
} from "@/data/webDevelopment";

export function WebKnowledgeFaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<"faqs" | "concepts">("faqs");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeItems =
    activeTab === "faqs" ? WEB_CUSTOMER_FAQS : WEB_CONCEPTS_EXPLAINED;

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-web-kb-reveal]"), {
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
      aria-labelledby="web-kb-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-web-kb-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Knowledge Base &amp; Honest Answers
            </p>
            <h2
              id="web-kb-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              Common Web Questions &amp; Core Concepts Explained
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("faqs");
                setOpenIndex(0);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeTab === "faqs"
                  ? "bg-[#5FE394] text-[#050706]"
                  : "border border-white/12 bg-white/[0.02] text-[#B5CBBE] hover:text-white"
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Customer Q&amp;A ({WEB_CUSTOMER_FAQS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("concepts");
                setOpenIndex(0);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeTab === "concepts"
                  ? "bg-[#5FE394] text-[#050706]"
                  : "border border-white/12 bg-white/[0.02] text-[#B5CBBE] hover:text-white"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Core Concepts ({WEB_CONCEPTS_EXPLAINED.length})
            </button>
          </div>
        </div>

        {/* Accordion Grid */}
        <div
          data-web-kb-reveal
          className="mt-8 grid gap-3 lg:grid-cols-2"
        >
          {activeItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#5FE394]/40 bg-[#08170F]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm font-semibold text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#9DB8AA] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#5FE394]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/8 px-5 pb-5 pt-3">
                    <p className="text-xs leading-relaxed text-[#C2D5CB] sm:text-sm">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Experience Transparency Note */}
        <div
          data-web-kb-reveal
          className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5FE394]">
            Project Experience Transparency
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#B5CBBE] sm:text-sm">
            Our founders&apos; hands-on background spans personal full-stack and
            app builds (<strong>The Brew Club</strong> and{" "}
            <strong>Know Via</strong>), Shopify theme development work (
            <strong>Briohive</strong> and <strong>Swarcanvas</strong>), and an
            ongoing agency website build (<strong>Profit Panthers</strong>).
            Personal and Shopify theme projects are shared transparently and are
            not presented as CloverScale commercial client case studies.
          </p>
        </div>

        {/* Bottom CTA */}
        <div
          data-web-kb-reveal
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#5FE394]/30 bg-gradient-to-br from-[#0A1E14] to-[#050807] p-6 sm:flex-row sm:items-center sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Start Your Web Project
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
              Launch a New Website or Onboard Your Existing Site
            </h3>
            <p className="mt-2 text-sm text-[#B5CBBE]">
              Share your business goals for a ₹9,999 Website Build &amp; Launch
              scope, or request an audit for our ₹1,999/month Maintenance plan.
            </p>
          </div>
          <Link
            href="/contact?service=fullstack-web-development"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#5FE394] px-6 py-3 text-sm font-medium text-[#050706] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#76ECA5]"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
