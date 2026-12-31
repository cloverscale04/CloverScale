"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

/**
 * Section 2 — Meet the Founders with interactive GSAP 3D-tilt portrait,
 * specular emerald sheen, curtain reveal, and staggered founder details.
 */
export function FoundersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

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

      const heading = section.querySelector<HTMLElement>("[data-founders-heading]");
      const curtain = section.querySelector<HTMLElement>("[data-founders-curtain]");
      const img = section.querySelector<HTMLElement>("[data-founders-img]");
      const caption = section.querySelector<HTMLElement>("[data-founders-caption]");
      const names = section.querySelectorAll<HTMLElement>("[data-founder-name]");
      const descs = section.querySelectorAll<HTMLElement>("[data-founder-desc]");
      const note = section.querySelector<HTMLElement>("[data-founders-note]");

      if (heading) {
        gsap.fromTo(
          heading,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true },
          },
        );
      }

      if (curtain && img) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: cardRef.current, start: "top 80%", once: true },
        });

        tl.fromTo(
          curtain,
          { scaleY: 1 },
          { scaleY: 0, duration: 0.9, ease: "power4.inOut" },
        ).fromTo(
          img,
          { scale: 1.1 },
          { scale: 1, duration: 1.05, ease: "power3.out" },
          0,
        );

        if (caption) {
          tl.fromTo(
            caption,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
            "-=0.4",
          );
        }
      }

      if (names.length > 0) {
        gsap.fromTo(
          names,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: names[0], start: "top 86%", once: true },
          },
        );
      }

      if (descs.length > 0) {
        gsap.fromTo(
          descs,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.12,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: descs[0], start: "top 86%", once: true },
          },
        );
      }

      if (note) {
        gsap.fromTo(
          note,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: note, start: "top 90%", once: true },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const rx = gsap.quickTo(card, "rotationX", {
      duration: 0.5,
      ease: "power3.out",
    });
    const ry = gsap.quickTo(card, "rotationY", {
      duration: 0.5,
      ease: "power3.out",
    });

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rx(-ny * 6);
      ry(nx * 7);
    };

    const onLeave = () => {
      rx(0);
      ry(0);
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="founders-heading"
      className="relative overflow-hidden bg-[#050706] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div data-founders-heading className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/85">
            Meet the Founders
          </p>
          <h2
            id="founders-heading"
            className="mt-3 text-2xl font-normal leading-snug tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]"
          >
            Behind CloverScale Are Two People Who Believe in Building.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Central Founders Visual — Interactive 3D-Tilt Portrait with Curtain Reveal */}
          <div className="lg:col-span-6" style={{ perspective: "1000px" }}>
            <div
              ref={cardRef}
              className="relative mx-auto max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400/35 via-white/10 to-emerald-500/15 p-px shadow-[0_30px_80px_rgba(0,0,0,0.65)] will-change-transform lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-[15px] bg-[#090d0b]">
                <Image
                  data-founders-img
                  src="/images/about/founder.png"
                  alt="Nikhil Singh and K Vaibhav, Founders of CloverScale"
                  width={1427}
                  height={1102}
                  className="h-auto w-full object-cover will-change-transform"
                />

                {/* GSAP Curtain Reveal */}
                <div
                  data-founders-curtain
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 origin-top bg-[#071C13]"
                />

                {/* Bottom frosted founder alignment bar */}
                <div
                  data-founders-caption
                  className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-xl border border-white/12 bg-[#050706]/70 px-4 py-2.5 backdrop-blur-md"
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                    <span className="text-xs font-normal text-white">
                      K Vaibhav
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Est. 2026
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-normal text-white">
                      Nikhil Singh
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Details */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#071C13]/35 p-6 backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/25">
              <div
                data-founder-name
                className="flex items-baseline justify-between gap-4"
              >
                <h3 className="text-base font-medium text-white sm:text-lg">
                  Nikhil Singh
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300/85">
                  Founder
                </span>
              </div>
              <div data-founder-desc>
                <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]">
                  Nikhil is focused on building digital products and experiences
                  through development. His work includes mobile applications,
                  full-stack platforms, 3D web experiences, and Shopify theme
                  development.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#071C13]/35 p-6 backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/25">
              <div
                data-founder-name
                className="flex items-baseline justify-between gap-4"
              >
                <h3 className="text-base font-medium text-white sm:text-lg">
                  K Vaibhav
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300/85">
                  Founder
                </span>
              </div>
              <div data-founder-desc>
                <p className="mt-3 text-[13px] leading-relaxed text-[#a9bdb2]">
                  Vaibhav brings together AI development and digital marketing
                  knowledge. His work focuses on AI models, trained AI systems,
                  AI call assistants, and Google and Meta advertising.
                </p>
              </div>
            </div>

            <p
              data-founders-note
              className="border-l border-emerald-400/40 pl-4 text-[13px] leading-relaxed text-[#c7d4cc]"
            >
              CloverScale was founded in 2026 by Nikhil Singh and K Vaibhav,
              bringing their different technical strengths and interests under
              one company.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
