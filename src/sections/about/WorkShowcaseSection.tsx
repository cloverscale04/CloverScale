"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrames";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

/**
 * Section 3 — Selected Work.
 * Showcases all five projects in exact order, each with its own presentation
 * and distinct GSAP ScrollTrigger rhythm.
 */
export function WorkShowcaseSection() {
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

      // 01 Profit Panthers — Smooth clipping reveal on large browser mockup
      const profitFrame = section.querySelector<HTMLElement>("[data-profit-frame]");
      if (profitFrame) {
        gsap.fromTo(
          profitFrame,
          { clipPath: "inset(8% 2% 8% 2% round 1rem)", opacity: 0, y: 20 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1rem)",
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: profitFrame, start: "top 82%", once: true },
          },
        );
      }

      // 02 Swarcanvas — Phone entrance + subtle scroll parallax
      const swarPhone = section.querySelector<HTMLElement>("[data-swar-phone]");
      if (swarPhone) {
        gsap.fromTo(
          swarPhone,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: swarPhone, start: "top 84%", once: true },
          },
        );
        gsap.fromTo(
          swarPhone,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: swarPhone,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      }

      // 03 Briohive — Horizontal editorial entrance
      const brioFrame = section.querySelector<HTMLElement>("[data-brio-frame]");
      const brioText = section.querySelector<HTMLElement>("[data-brio-text]");
      if (brioFrame) {
        gsap.fromTo(
          brioFrame,
          { x: -28, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: brioFrame, start: "top 84%", once: true },
          },
        );
      }
      if (brioText) {
        gsap.fromTo(
          brioText,
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: brioText, start: "top 84%", once: true },
          },
        );
      }

      // 04 The Brew Club — Spacious scale-up interface reveal
      const brewFrame = section.querySelector<HTMLElement>("[data-brew-frame]");
      if (brewFrame) {
        gsap.fromTo(
          brewFrame,
          { scale: 0.96, y: 28, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: brewFrame, start: "top 84%", once: true },
          },
        );
      }

      // 05 KnowVia — Two-phone side-by-side scroll-controlled convergence
      const knowGroup = section.querySelector<HTMLElement>("[data-knowvia-group]");
      const knowLeft = section.querySelector<HTMLElement>("[data-knowvia-left]");
      const knowRight = section.querySelector<HTMLElement>("[data-knowvia-right]");
      if (knowGroup && knowLeft && knowRight) {
        gsap.fromTo(
          knowLeft,
          { x: -22, y: 34, opacity: 0, rotate: -6 },
          {
            x: 0,
            y: 8,
            opacity: 1,
            rotate: -3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: knowGroup,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.65,
            },
          },
        );

        gsap.fromTo(
          knowRight,
          { x: 22, y: 44, opacity: 0, rotate: 6 },
          {
            x: 0,
            y: -8,
            opacity: 1,
            rotate: 3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: knowGroup,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.65,
            },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24 lg:py-28"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #071911 45%, #050706 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/85">
            Selected Work
          </p>
          <h2
            id="work-heading"
            className="mt-3 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]"
          >
            We Don&apos;t Just Talk About Ideas. We Build Them.
          </h2>
        </div>

        <div className="mt-14 space-y-24 sm:space-y-28 lg:space-y-32">
          {/* 01 — Profit Panthers (Agency Website Currently Being Developed) */}
          <article className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
                  01 — Profit Panthers
                </span>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#a9bdb2] sm:text-sm">
                  An agency website currently being developed, bringing together
                  digital marketing, creative direction, and online brand
                  identity.
                </p>
                <p className="mt-1.5 text-xs text-[#789184]">
                  Ongoing work under Profit Panther — not a completed
                  CloverScale client delivery.
                </p>
              </div>

              <a
                href="https://profitpanthers.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 sm:self-auto"
              >
                <span>profitpanthers.com</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              </a>
            </div>

            <div data-profit-frame>
              <BrowserFrame url="https://profitpanthers.com">
                <Image
                  src="/images/about/profitpanthers.png"
                  alt="Profit Panthers agency website desktop screenshot"
                  width={1723}
                  height={763}
                  className="h-auto w-full object-contain"
                />
              </BrowserFrame>
            </div>
          </article>

          {/* 02 — Swarcanvas (Shopify Theme Development + Phone Frame) */}
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
                02 — Swarcanvas
              </span>
              <h3 className="mt-2.5 text-xl font-normal text-white sm:text-2xl">
                Shopify Theme Development
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]">
                Sole Developer responsible for designing and implementing Swarcanvas’s Shopify storefront under Profit Panther, building responsive mobile-first layouts, intuitive navigation, and polished product merchandising experiences.
              </p>
              <div className="mt-5">
                <a
                  href="https://swarcanvas.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10"
                >
                  <span>swarcanvas.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div data-swar-phone className="mx-auto w-[220px] sm:w-[250px]">
                <PhoneFrame>
                  <Image
                    src="/images/about/swarcanvas.png"
                    alt="Swarcanvas mobile website screenshot"
                    width={468}
                    height={1048}
                    className="h-auto w-full object-contain"
                  />
                </PhoneFrame>
              </div>
            </div>
          </article>

          {/* 03 — Briohive (Shopify Theme Development + Desktop Frame) */}
          <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div data-brio-frame className="order-2 lg:order-1 lg:col-span-8">
              <BrowserFrame url="https://briohive.com">
                <Image
                  src="/images/about/briohive.png"
                  alt="Briohive desktop website screenshot"
                  width={1846}
                  height={1033}
                  className="h-auto w-full object-contain"
                />
              </BrowserFrame>
            </div>

            <div data-brio-text className="order-1 lg:order-2 lg:col-span-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
                03 — Briohive
              </span>
              <h3 className="mt-2.5 text-xl font-normal text-white sm:text-2xl">
                Shopify Theme Development
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]">
                Sole Developer of the Shopify theme for Briohive under Profit Panther, independently building collection-led storefront sections and apparel browsing layouts.
              </p>
              <div className="mt-5">
                <a
                  href="https://briohive.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10"
                >
                  <span>briohive.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* 04 — The Brew Club (Personal Full-Stack Development Project) */}
          <article className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
                04 — The Brew Club
              </span>
              <h3 className="mt-2 text-xl font-normal text-white sm:text-2xl">
                Personal Full-Stack Development Project
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#a9bdb2] sm:text-sm">
                A personal full-stack creator support and crowdfunding platform
                featuring a searchable creator directory, skill-based filtering
                across engineering and design stacks, saved creator profiles, and
                onboarding flows for independent makers.
              </p>
            </div>

            <div data-brew-frame>
              <BrowserFrame url="thebrewclub">
                <Image
                  src="/images/about/brewclub.png"
                  alt="The Brew Club full-stack platform desktop interface"
                  width={1562}
                  height={1007}
                  className="h-auto w-full object-contain"
                />
              </BrowserFrame>
            </div>
          </article>

          {/* 05 — KnowVia (Personal Application Development Project) */}
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
                05 — KnowVia
              </span>
              <h3 className="mt-2.5 text-xl font-normal text-white sm:text-2xl">
                Personal Application Development Project
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2] sm:text-sm">
                An AI-powered document Q&amp;A and knowledge mastery platform
                that turns scattered notes into an interconnected knowledge
                experience—combining document import, grounded AI Q&amp;A,
                flashcards, and spaced-repetition study.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div
                data-knowvia-group
                className="mx-auto grid max-w-lg grid-cols-2 items-center gap-3 sm:gap-7"
              >
                <div
                  data-knowvia-left
                  className="mx-auto w-full max-w-[160px] sm:max-w-[215px]"
                >
                  <PhoneFrame>
                    <Image
                      src="/images/about/knowvia1.png"
                      alt="KnowVia mobile application dashboard screen"
                      width={612}
                      height={1226}
                      className="h-auto w-full object-contain"
                    />
                  </PhoneFrame>
                </div>

                <div
                  data-knowvia-right
                  className="mx-auto w-full max-w-[160px] sm:max-w-[215px]"
                >
                  <PhoneFrame>
                    <Image
                      src="/images/about/knowia2.png"
                      alt="KnowVia mobile application AI document Q&A screen"
                      width={604}
                      height={1212}
                      className="h-auto w-full object-contain"
                    />
                  </PhoneFrame>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
