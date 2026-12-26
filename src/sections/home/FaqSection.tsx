"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { PLACEHOLDER_EMAIL } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Editorial split-layout FAQ section in CloverScale's obsidian & dark-emerald
 * glass aesthetic, positioned above the TechMarquee and Footer.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden border-t border-white/10 py-16 sm:py-20 lg:py-24"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #071911 52%, #050706 100%)",
      }}
    >
      {/* Restrained ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-0 h-96 w-[560px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.7) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column — Editorial Heading, Supporting Copy & Contact CTA */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2
              id="faq-heading"
              className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[1.75rem]"
            >
              Clarity before we build.
            </h2>

            <p className="mt-3 max-w-sm text-xs font-normal leading-relaxed text-[#9fb3a7] sm:text-[13px]">
              Straightforward answers about our six core capabilities, how we
              structure engagements, and what to expect when working with
              CloverScale.
            </p>

            <div className="mt-6">
              <a
                href={`mailto:${PLACEHOLDER_EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0B2A1C]/80 px-4 py-2 text-xs font-normal text-white backdrop-blur-md transition-all duration-200 hover:border-emerald-400/50 hover:bg-emerald-700/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <span>Start a conversation</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-emerald-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column — Dark-Emerald Glass Accordion Cards */}
          <div className="space-y-2.5 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={cn(
                    "rounded-2xl border backdrop-blur-md transition-colors duration-200",
                    isOpen
                      ? "border-emerald-400/30 bg-[#0B2A1C]/65"
                      : "border-white/10 bg-[#071C13]/45 hover:border-emerald-400/20 hover:bg-[#071C13]/65",
                  )}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-2xl sm:px-6"
                    >
                      <span className="text-[13px] font-normal text-white sm:text-sm">
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                          isOpen
                            ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300"
                            : "border-white/12 bg-white/[0.04] text-white/70",
                        )}
                      >
                        {isOpen ? (
                          <Minus className="h-3 w-3" />
                        ) : (
                          <Plus className="h-3 w-3" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={cn(
                      "grid transition-all duration-300 ease-out motion-reduce:transition-none",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/10 px-5 pb-4 pt-3 text-xs font-normal leading-relaxed text-[#b2c4b9] sm:px-6 sm:text-[13px]">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
