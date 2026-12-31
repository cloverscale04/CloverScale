import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  ZohoMailIcon,
} from "@/components/icons/SocialIcons";
import { DIRECT_CONTACT_DETAILS } from "@/data/contact";
import { AfterSendSection } from "@/sections/contact/AfterSendSection";
import { BriefGuideSection } from "@/sections/contact/BriefGuideSection";

export const metadata: Metadata = {
  title: "Contact Us — CloverScale",
  description:
    "Discuss your digital product, Shopify storefront, or growth marketing requirements with CloverScale.",
  alternates: {
    canonical: "https://cloverscale.in/contact",
  },
};

const SOCIAL_ICON_MAP = {
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
} as const;

export default function ContactPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050706] pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Full-page background.png */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <Image
          src="/images/about/background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050706]/72 via-[#050706]/60 to-[#050706]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Introductory Heading */}
        <div className="max-w-xl">
          <h1 className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]">
            Let&apos;s discuss your next digital build.
          </h1>

          <p className="mt-3 text-xs font-normal leading-relaxed text-[#9fb3a7] sm:text-[13px]">
            Have a custom application, web platform, Shopify storefront, or
            growth initiative in mind? Reach out to CloverScale with your
            requirements and our team will guide you from initial scope to
            launch.
          </p>
        </div>

        {/* Two-Column Content: Enquiry Form + Direct Contact */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            {/* Direct Contact & Social Media */}
            <div className="rounded-2xl border border-emerald-500/18 bg-[#071C13]/45 p-6 backdrop-blur-xl sm:p-7">
              <h2 className="text-base font-medium text-white">
                Direct Contact
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#9fb3a7]">
                Prefer to reach out directly? Connect with us via email or our
                social channels.
              </p>

              <div className="mt-5 space-y-3">
                {/* Business Email */}
                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#050706]/55 px-4 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#071C13]/12 bg-[#F0F7F3]">
                    <ZohoMailIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-300/80">
                      Business Email
                    </span>
                    {DIRECT_CONTACT_DETAILS.businessEmailHref ? (
                      <a
                        href={DIRECT_CONTACT_DETAILS.businessEmailHref}
                        className="block truncate text-[13px] font-normal text-white transition-colors hover:text-emerald-300"
                      >
                        {DIRECT_CONTACT_DETAILS.businessEmailLabel}
                      </a>
                    ) : (
                      <span className="block truncate text-[13px] font-normal text-white/75">
                        {DIRECT_CONTACT_DETAILS.businessEmailLabel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Social Media Channels */}
                <div className="pt-2">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-300/80">
                    Social Channels
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                    {DIRECT_CONTACT_DETAILS.socialLinks.map((item) => {
                      const Icon = SOCIAL_ICON_MAP[item.id];
                      const content = (
                        <>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd]">
                            <Icon />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-normal text-white">
                              {item.label}
                            </span>
                            <span className="block truncate text-[11px] text-white/55">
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
                          aria-label={`${item.label} coming soon`}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#050706]/55 px-3.5 py-2.5 opacity-75"
                        >
                          {content}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <AfterSendSection />
        <BriefGuideSection />
      </div>
    </section>
  );
}
