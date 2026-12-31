"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

const CAPABILITIES = [
  "Mobile application development",
  "Full-stack web development",
  "Shopify and e-commerce development",
  "AI development",
  "Performance marketing",
  "Social media marketing",
  "SEO and organic growth",
] as const;

/**
 * Section 5 — More Than Websites.
 * Asymmetrical composition featuring appdev.jpeg and CloverScale's capabilities.
 */
export function CapabilitiesSection() {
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

      const visual = section.querySelector<HTMLElement>("[data-cap-visual]");
      const items = section.querySelectorAll<HTMLElement>("[data-cap-item]");

      if (visual) {
        gsap.fromTo(
          visual,
          { clipPath: "inset(8% 0% 8% 0% round 1rem)", scale: 0.97, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1rem)",
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: visual, start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          visual,
          { y: 16 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: visual,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { x: 18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: items[0], start: "top 86%", once: true },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24 lg:py-28"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #071911 55%, #050706 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Visual */}
          <div className="lg:col-span-7">
            <div
              data-cap-visual
              className="overflow-hidden rounded-2xl border border-white/12 bg-[#07110C] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              <Image
                src="/images/about/appdev.jpeg"
                alt="CloverScale mobile and application development environment"
                width={1600}
                height={900}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* Copy & Capabilities */}
          <div className="lg:col-span-5">
            <p
              data-cap-item
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/85"
            >
              More Than Websites
            </p>
            <h2
              id="capabilities-heading"
              data-cap-item
              className="mt-3 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl"
            >
              Technology Has More Than One Direction.
            </h2>
            <p
              data-cap-item
              className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]"
            >
              CloverScale brings engineering, applied AI, and digital growth
              together across our six core service pillars:
            </p>

            <ul className="mt-5 space-y-2.5">
              {CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  data-cap-item
                  className="flex items-center gap-3 text-[13px] text-[#d9e4dd]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <p
              data-cap-item
              className="mt-5 text-xs leading-relaxed text-[#789184]"
            >
              AI systems and paid acquisition are woven directly into our six
              public service offerings rather than treated as separate silos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
