"use client";

import { useRef, useState } from "react";
import { ChevronDown, Cpu, Globe, Server } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  DNS_RECORDS,
  DOMAIN_EXTENSIONS,
  HOSTING_PROVIDERS_INFO,
  WEB_TECH_STACK,
  type WebTechItem,
} from "@/data/webDevelopment";

const TECH_CATEGORIES: Array<WebTechItem["category"]> = [
  "Frontend",
  "Backend",
  "Database",
  "Hosting & Infrastructure",
  "Storage",
  "Tools",
];

export function WebTechAndInfraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<WebTechItem["category"]>("Frontend");
  const [showInfraGuide, setShowInfraGuide] = useState(false);

  const filteredTech = WEB_TECH_STACK.filter(
    (item) => item.category === activeCategory
  );

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(root.querySelectorAll("[data-web-tech-reveal]"), {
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
      aria-labelledby="web-tech-heading"
      className="relative z-10 border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-web-tech-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#5FE394]">
              Technology Stack &amp; Infrastructure Guide
            </p>
            <h2
              id="web-tech-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              Requirement-Driven Tech Stack, Domains, DNS &amp; Hosting
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#9DB8AA] sm:text-base">
            We choose technologies based on what your project actually needs—not
            hype—and keep infrastructure costs transparent.
          </p>
        </div>

        {/* Category Filter */}
        <div
          data-web-tech-reveal
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter web technology stack by category"
        >
          {TECH_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeCategory === category
                  ? "bg-[#5FE394] text-[#050706]"
                  : "border border-white/12 bg-white/[0.02] text-[#B5CBBE] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Tech Cards */}
        <div
          data-web-tech-reveal
          className="mt-6 grid gap-5 lg:grid-cols-2"
        >
          {filteredTech.map((tech) => (
            <article
              key={tech.name}
              className="rounded-3xl border border-white/10 bg-white/[0.025] p-6"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5FE394]">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                {tech.category}
              </div>
              <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                {tech.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D6E6DC] sm:text-sm">
                {tech.whatItIs} — {tech.problemSolved}
              </p>

              <div className="mt-4 grid gap-3 border-t border-white/8 pt-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-medium text-[#5FE394]">How it works</p>
                  <p className="mt-1 leading-relaxed text-[#9DB8AA]">
                    {tech.howItWorks}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#5FE394]">When to use / skip</p>
                  <p className="mt-1 leading-relaxed text-[#9DB8AA]">
                    Use: {tech.whenToUse} Skip: {tech.whenNotToUse}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#5FE394]">
                    Pros &amp; Limitations
                  </p>
                  <p className="mt-1 leading-relaxed text-[#9DB8AA]">
                    {tech.prosAndLimits}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#5FE394]">
                    Licensing &amp; Client Cost
                  </p>
                  <p className="mt-1 leading-relaxed text-[#9DB8AA]">
                    {tech.pricingAndClientCost}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expandable Hosting, Domains, DNS & SSL Deep-Dive */}
        <div
          data-web-tech-reveal
          className="mt-10 rounded-3xl border border-white/10 bg-[#07130D]/80"
        >
          <button
            type="button"
            onClick={() => setShowInfraGuide((prev) => !prev)}
            aria-expanded={showInfraGuide}
            className="flex w-full items-center justify-between gap-4 p-6 text-left sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE394]">
                <Server className="h-4 w-4" aria-hidden="true" />
                Hosting, Domains, DNS Records &amp; Third-Party Cost Guide
              </div>
              <p className="mt-2 text-sm text-[#C2D5CB]">
                Understand domain extensions, DNS records (A, AAAA, CNAME, MX,
                TXT, NS), SSL/TLS, and verified provider commercial-use rules.
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#5FE394] transition-transform duration-300 ${
                showInfraGuide ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {showInfraGuide && (
            <div className="space-y-8 border-t border-white/10 p-6 sm:p-8">
              {/* Cost Separation */}
              <div className="rounded-2xl border border-white/8 bg-black/35 p-5">
                <h3 className="text-sm font-semibold text-white">
                  Development Fee vs. Client-Owned Infrastructure Costs
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9DB8AA]">
                  CloverScale&apos;s ₹9,999 build fee covers design, development,
                  and deployment labor—not recurring third-party bills. Domain
                  registration/renewal, frontend &amp; backend hosting, managed
                  databases, file storage, transactional email, API usage,
                  payment gateway fees, and premium licenses are billed directly
                  to your own accounts.
                </p>
              </div>

              {/* Domain Extensions & DNS Records */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-black/30 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Globe className="h-4 w-4 text-[#5FE394]" aria-hidden="true" />
                    Common Domain Extensions
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {DOMAIN_EXTENSIONS.map((item) => (
                      <li key={item.ext} className="text-xs text-[#C2D5CB]">
                        <span className="font-semibold text-[#5FE394]">
                          {item.ext}
                        </span>{" "}
                        — {item.typicalUse}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/8 bg-black/30 p-5">
                  <h3 className="text-sm font-semibold text-white">
                    DNS Records &amp; SSL/HTTPS Explained
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {DNS_RECORDS.map((rec) => (
                      <li key={rec.type} className="text-xs text-[#C2D5CB]">
                        <span className="font-semibold text-[#5FE394]">
                          {rec.type}
                        </span>{" "}
                        — {rec.purpose}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-white/8 pt-3 text-xs text-[#9DB8AA]">
                    SSL/TLS encrypts traffic between visitor browsers and your
                    server over HTTPS.
                  </p>
                </div>
              </div>

              {/* Verified Provider Comparison */}
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Hosting Provider Pricing &amp; Commercial-Use Notes (Estimated)
                </h3>
                <p className="mt-1 text-xs text-[#8DA899]">
                  Illustrative third-party provider estimates (not CloverScale
                  charges); verify directly with each provider before purchase.
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {HOSTING_PROVIDERS_INFO.map((prov) => (
                    <div
                      key={prov.provider}
                      className="rounded-2xl border border-white/8 bg-black/35 p-4"
                    >
                      <h4 className="text-sm font-semibold text-white">
                        {prov.provider}
                      </h4>
                      <p className="mt-1 text-xs text-[#9DB8AA]">
                        {prov.purpose}
                      </p>
                      <p className="mt-2 text-xs text-[#D6E6DC]">
                        {prov.pricingSummary}
                      </p>
                      <p className="mt-2 text-[11px] text-[#5FE394]">
                        {prov.commercialUseNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
