"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ServiceDetail } from "@/data/services";
import { gsap, useGSAP } from "@/lib/gsap";

interface ServiceDetailHeroProps {
  service: ServiceDetail;
}

/**
 * Individual service hero/banner composition.
 * Intentionally leaves everything below the hero empty for future content.
 */
export function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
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

      const items = section.querySelectorAll<HTMLElement>("[data-detail-in]");
      const media = section.querySelector<HTMLElement>("[data-detail-media]");

      const tl = gsap.timeline({ delay: 0.08 });

      if (items.length > 0) {
        tl.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.09,
            ease: "power3.out",
          },
        );
      }

      if (media) {
        tl.fromTo(
          media,
          {
            clipPath: "inset(8% 0% 8% 0% round 1.5rem)",
            scale: 1.03,
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.35",
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="service-detail-heading"
      className="relative z-10 pb-24 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div data-detail-in>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs text-[#9fb3a7] transition-colors hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-full"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Services</span>
          </Link>
        </div>

        <div
          data-detail-in
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-400/90">
            {service.number}
          </span>

          {service.comingSoon && (
            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300">
              Coming Soon
            </span>
          )}
        </div>

        <h1
          id="service-detail-heading"
          data-detail-in
          className="mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[3rem]"
        >
          {service.title}
        </h1>

        <div
          data-detail-media
          className="mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#07110C] shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:mt-10"
        >
          <div className="relative aspect-video w-full">
            <Image
              src={service.image}
              alt={service.title}
              width={service.width}
              height={service.height}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
