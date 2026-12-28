"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA, type ServiceDetail } from "@/data/services";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const GRID_SPANS: Record<string, string> = {
  "app-development": "lg:col-span-7",
  "fullstack-web-development": "lg:col-span-5",
  "shopify-ecommerce": "lg:col-span-5",
  "performance-marketing": "lg:col-span-7",
  "ai-automation": "lg:col-span-6",
  "seo-organic-growth": "lg:col-span-6",
  "social-media-marketing": "lg:col-span-12",
};

function ServiceCard({
  service,
  spanClass,
}: {
  service: ServiceDetail;
  spanClass: string;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const isFeaturedWide = service.slug === "social-media-marketing";

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const rx = gsap.quickTo(card, "rotationX", {
      duration: 0.45,
      ease: "power3.out",
    });
    const ry = gsap.quickTo(card, "rotationY", {
      duration: 0.45,
      ease: "power3.out",
    });

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rx(-ny * 3.5);
      ry(nx * 4);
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
    <div className={cn(spanClass)} style={{ perspective: "1000px" }}>
      <Link
        ref={cardRef}
        href={`/services/${service.slug}`}
        data-service-card
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#07140E]/75 backdrop-blur-xl transition-colors duration-300 hover:border-emerald-400/40 hover:bg-[#091D14]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 will-change-transform",
          isFeaturedWide && "lg:grid lg:grid-cols-12 lg:items-center",
        )}
      >
        {/* Subtle emerald border glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 shadow-[inset_0_0_40px_rgba(16,185,129,0.12)] transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* 16:9 Media Container */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#050706]",
            isFeaturedWide ? "lg:col-span-7 lg:h-full" : "",
          )}
        >
          <div
            data-card-media
            className="relative aspect-video w-full overflow-hidden"
          >
            <Image
              src={service.image}
              alt={service.title}
              width={service.width}
              height={service.height}
              sizes={
                isFeaturedWide
                  ? "(max-width: 1024px) 100vw, 58vw"
                  : "(max-width: 1024px) 100vw, 50vw"
              }
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07140E]/75 via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Card Content */}
        <div
          className={cn(
            "relative flex flex-1 flex-col justify-between p-6 sm:p-7",
            isFeaturedWide ? "lg:col-span-5 lg:p-9" : "",
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span
                data-card-num
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-400/90"
              >
                {service.number}
              </span>

              {service.comingSoon && (
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-300">
                  Coming Soon
                </span>
              )}
            </div>

            <h2
              data-card-title
              className="mt-3 text-lg font-normal tracking-[-0.015em] text-white sm:text-xl"
            >
              {service.title}
            </h2>

            <p className="mt-2.5 text-[13px] leading-relaxed text-[#a9bdb2]">
              {service.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs font-normal tracking-[0.02em] text-[#c7d4cc] transition-colors group-hover:text-emerald-300">
              {service.comingSoon ? "Preview service" : "Explore service"}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition-all duration-300 group-hover:border-emerald-400/45 group-hover:bg-emerald-500/20 group-hover:text-emerald-300">
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/**
 * Asymmetric editorial grid for all seven CloverScale services
 * with GSAP ScrollTrigger reveals, image clipping, and hover tilt.
 */
export function ServicesGrid() {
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

      const cards = section.querySelectorAll<HTMLElement>("[data-service-card]");
      cards.forEach((card, idx) => {
        const media = card.querySelector<HTMLElement>("[data-card-media]");
        const num = card.querySelector<HTMLElement>("[data-card-num]");
        const title = card.querySelector<HTMLElement>("[data-card-title]");

        gsap.fromTo(
          card,
          { y: 34, opacity: 0, rotateX: 3 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            delay: (idx % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 86%", once: true },
          },
        );

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(8% 0% 8% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 86%", once: true },
            },
          );
        }

        if (num && title) {
          gsap.fromTo(
            [num, title],
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.07,
              delay: 0.14,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 86%", once: true },
            },
          );
        }
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="CloverScale Services"
      className="relative z-10 pb-24 sm:pb-28 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {SERVICES_DATA.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              spanClass={GRID_SPANS[service.slug] ?? "lg:col-span-6"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
