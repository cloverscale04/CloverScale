import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/icons/SocialIcons";
import { DIRECT_CONTACT_DETAILS, NEXT_STEPS } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact Us — CloverScale",
  description:
    "Discuss your digital product, Shopify storefront, or growth marketing requirements with CloverScale.",
};

const SOCIAL_ICON_MAP = {
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
} as const;

export default function ContactPage() {
  return (
    <section
      className="relative min-h-screen overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-28 lg:pt-36"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #071911 45%, #050706 100%)",
      }}
    >
      {/* Subtle ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.75) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        {/* Introductory Heading */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              Contact Us
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s discuss your next digital build.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#9fb3a7] sm:text-base">
            Have a custom application, web platform, Shopify storefront, or
            growth initiative in mind? Reach out to CloverScale with your
            requirements and our team will guide you from initial scope to
            launch.
          </p>
        </div>

        {/* Two-Column Content: Enquiry Form + Direct Contact & Next Steps */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            {/* Direct Contact & Social Media (Editable Placeholders) */}
            <div className="rounded-3xl border border-emerald-500/18 bg-[#071C13]/45 p-6 backdrop-blur-xl sm:p-7">
              <h2 className="text-lg font-semibold text-white">
                Direct Contact
              </h2>
              <p className="mt-1.5 text-sm text-[#9fb3a7]">
                Prefer to reach out directly? Connect with us via email or our
                social channels.
              </p>

              <div className="mt-5 space-y-3">
                {/* Business Email Placeholder */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#050706]/55 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300/80">
                      Business Email
                    </span>
                    {DIRECT_CONTACT_DETAILS.businessEmailHref ? (
                      <a
                        href={DIRECT_CONTACT_DETAILS.businessEmailHref}
                        className="block truncate text-sm font-medium text-white hover:text-emerald-300"
                      >
                        {DIRECT_CONTACT_DETAILS.businessEmailLabel}
                      </a>
                    ) : (
                      <span className="block truncate text-sm font-medium text-white/75">
                        {DIRECT_CONTACT_DETAILS.businessEmailLabel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Social Media Channels */}
                <div className="pt-2">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300/80">
                    Social Channels
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                    {DIRECT_CONTACT_DETAILS.socialLinks.map((item) => {
                      const Icon = SOCIAL_ICON_MAP[item.id];
                      const content = (
                        <>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd]">
                            <Icon />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-white">
                              {item.label}
                            </span>
                            <span className="block truncate text-xs text-white/55">
                              {item.placeholderText}
                            </span>
                          </span>
                        </>
                      );

                      if (item.href) {
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.label}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#050706]/55 px-3.5 py-2.5 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10"
                          >
                            {content}
                          </a>
                        );
                      }

                      return (
                        <div
                          key={item.id}
                          aria-label={`${item.label} placeholder`}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#050706]/55 px-3.5 py-2.5"
                        >
                          {content}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens After Submitting */}
            <div className="rounded-3xl border border-white/10 bg-[#071C13]/35 p-6 backdrop-blur-xl sm:p-7">
              <h2 className="text-lg font-semibold text-white">
                What Happens Next
              </h2>
              <ol className="mt-5 space-y-4">
                {NEXT_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-xs font-semibold text-emerald-300">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#9fb3a7]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
