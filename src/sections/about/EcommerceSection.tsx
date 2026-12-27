"use client";

import { useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

const SHOPIFY_PROJECTS = [
  {
    name: "Swarcanvas",
    note: "Shopify theme development for a music-inspired apparel storefront.",
  },
  {
    name: "Briohive",
    note: "Shopify theme development for collection-led apparel merchandising.",
  },
  {
    name: "Shaura",
    note: "Shopify theme development tailored for a brand-focused online store.",
  },
] as const;

/**
 * Section 4 — E-commerce Development Experience.
 * Accurately presents Shopify theme development under Profit Panther.
 */
export function EcommerceSection() {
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

      const items = section.querySelectorAll<HTMLElement>("[data-ecom-item]");
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ecommerce-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#050706] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div data-ecom-item className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/85">
              E-commerce Development
            </p>
            <h2
              id="ecommerce-heading"
              className="mt-3 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl"
            >
              Creating Digital Stores That Feel Like Brands.
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-[#a9bdb2]">
              Nikhil has worked as a Shopify theme developer, contributing theme
              engineering across three Shopify websites under Profit Panther.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#789184]">
              These were previous Shopify theme development projects under
              Profit Panther, not CloverScale client projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {SHOPIFY_PROJECTS.map((project, idx) => (
              <div
                key={project.name}
                data-ecom-item
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#071C13]/35 p-5 backdrop-blur-md transition-colors duration-200 hover:border-emerald-400/25"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium text-emerald-300/80">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-medium text-white">
                      {project.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9fb3a7]">
                    {project.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
