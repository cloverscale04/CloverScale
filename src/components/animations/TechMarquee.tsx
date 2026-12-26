"use client";

import { useRef } from "react";
import {
  siCloudflare,
  siGit,
  siGithub,
  siGoogleanalytics,
  siGooglesearchconsole,
  siGreensock,
  siJavascript,
  siLucide,
  siNextdotjs,
  siReact,
  siReacthookform,
  siResend,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siZod,
} from "simple-icons";
import { gsap, useGSAP } from "@/lib/gsap";

interface TechItem {
  name: string;
  path: string;
  viewBox?: string;
}

const LENIS_PATH =
  "M2 15.5C5.2 15.5 6.8 8.5 10 8.5C13.2 8.5 14.8 15.5 18 15.5C19.8 15.5 21 13.5 22 11.5";

const TECH_ITEMS: readonly TechItem[] = [
  { name: "Next.js", path: siNextdotjs.path },
  { name: "React", path: siReact.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "JavaScript", path: siJavascript.path },
  { name: "Tailwind CSS", path: siTailwindcss.path },
  { name: "GSAP", path: siGreensock.path },
  { name: "GSAP ScrollTrigger", path: siGreensock.path },
  { name: "Three.js", path: siThreedotjs.path },
  { name: "React Three Fiber", path: siReact.path },
  { name: "Drei", path: siThreedotjs.path },
  { name: "Lenis", path: LENIS_PATH, viewBox: "0 0 24 24" },
  { name: "React Hook Form", path: siReacthookform.path },
  { name: "Zod", path: siZod.path },
  { name: "Resend", path: siResend.path },
  { name: "Cloudflare", path: siCloudflare.path },
  { name: "Cloudflare Turnstile", path: siCloudflare.path },
  { name: "Vercel", path: siVercel.path },
  { name: "Git", path: siGit.path },
  { name: "GitHub", path: siGithub.path },
  { name: "Google Analytics 4", path: siGoogleanalytics.path },
  { name: "Google Search Console", path: siGooglesearchconsole.path },
  { name: "Lucide Icons", path: siLucide.path },
] as const;

function MarqueeItem({ item }: { item: TechItem }) {
  const isStroke = Boolean(item.viewBox);

  return (
    <div className="flex shrink-0 items-center gap-2.5 px-4 sm:px-5">
      <svg
        viewBox={item.viewBox ?? "0 0 24 24"}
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
      gsap.to(tweenRef.current, { timeScale: 0, duration: 0.35, ease: "power2.out" });
    }
  };

  const handleMouseLeave = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      tweenRef.current
    ) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.35, ease: "power2.out" });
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

      <div ref={trackRef} className="flex w-max items-center will-change-transform">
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
