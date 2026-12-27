"use client";

import { useRef } from "react";
import { TECH_ITEMS, type TechItem } from "@/data/techMarquee";
import { gsap, useGSAP } from "@/lib/gsap";

function MarqueeItem({ item }: { item: TechItem }) {
  const isStroke = Boolean(item.stroke);

  return (
    <div className="flex shrink-0 items-center gap-2.5 px-4 sm:px-5">
      <svg
        viewBox="0 0 24 24"
        fill={isStroke ? "none" : "currentColor"}
        stroke={isStroke ? "currentColor" : "none"}
        strokeWidth={isStroke ? "2" : undefined}
        strokeLinecap={isStroke ? "round" : undefined}
        className="h-4 w-4 shrink-0 text-white/75"
        aria-hidden="true"
      >
        <path d={item.path} />
      </svg>
      <span className="whitespace-nowrap text-[12px] font-normal tracking-[0.01em] text-[#c7d4cc] sm:text-[13px]">
        {item.name}
      </span>
    </div>
  );
}

/**
 * Slim, full-width, seamless right-to-left GSAP technology marquee
 * placed immediately above the Footer across all pages.
 */
export function TechMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      tweenRef.current = gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -50,
          duration: 44,
          ease: "none",
          repeat: -1,
        },
      );

      return () => {
        tweenRef.current?.kill();
        tweenRef.current = null;
      };
    },
    { scope: wrapperRef },
  );

  const handleMouseEnter = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      tweenRef.current
    ) {
      gsap.to(tweenRef.current, {
        timeScale: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      tweenRef.current
    ) {
      gsap.to(tweenRef.current, {
        timeScale: 1,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  return (
    <section
      ref={wrapperRef}
      aria-label="Technologies and development tools"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#050706] py-3.5 sm:py-4"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050706] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050706] to-transparent sm:w-20"
      />

      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {/* Primary track */}
        <div className="flex shrink-0 items-center">
          {TECH_ITEMS.map((item) => (
            <MarqueeItem key={`a-${item.name}`} item={item} />
          ))}
        </div>

        {/* Duplicate track for seamless infinite loop */}
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {TECH_ITEMS.map((item) => (
            <MarqueeItem key={`b-${item.name}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
