import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  ZohoMailIcon,
} from "@/components/icons/SocialIcons";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LEGAL_LINKS,
  NAV_LINKS,
  PLACEHOLDER_EMAIL,
  SERVICES_LIST,
} from "@/data/navigation";
import { FooterAccordion } from "./FooterAccordion";
import { FooterLogo3D } from "./FooterLogo3D";
import { FooterSpotlight } from "./FooterSpotlight";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    icon: FacebookIcon,
  },
  {
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
] as const;

/**
 * Premium dark-green agency footer with centered mobile layout & accordions,
 * 4 balanced desktop columns, 3D logo, and legal bar.
 */
export function Footer() {
  const quickLinks = NAV_LINKS.map((item) => ({
    label: item.label,
    href: item.href,
  }));

  const serviceLinks = SERVICES_LIST.map((service) => ({
    label: service.title,
    href: service.href,
  }));

  return (
    <FooterSpotlight>
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 lg:px-12 lg:pt-20 xl:px-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand (Centered on mobile) */}
          <div
            data-footer-reveal
            className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4 lg:pr-6"
          >
            <div className="mx-auto sm:mx-0">
              <FooterLogo3D />
            </div>

            <p className="mt-4 max-w-xs text-[13px] font-normal leading-relaxed text-[#9fb3a7]">
              Building digital experiences and growth strategies that move
              brands forward.
            </p>
          </div>

          {/* Column 2 — Quick Links (Accordion on mobile) */}
          <FooterAccordion
            title="Quick Links"
            links={quickLinks}
            className="lg:col-span-2"
          />

          {/* Column 3 — Our Services (Accordion on mobile) */}
          <FooterAccordion
            title="Our Services"
            links={serviceLinks}
            className="lg:col-span-3"
          />

          {/* Column 4 — Connect With Us (Centered on mobile) */}
          <div
            data-footer-reveal
            className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-3"
          >
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
              Connect With Us
            </h2>

            <div className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;

                if (!("href" in social) || !social.href) {
                  return (
                    <span
                      key={social.label}
                      role="img"
                      aria-label={`${social.label} (coming soon)`}
                      title={`${social.label} (coming soon)`}
                      className="flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd]/70"
                    >
                      <Icon />
                    </span>
                  );
                }

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <a
              href={`mailto:${PLACEHOLDER_EMAIL}`}
              aria-label={`Email ${PLACEHOLDER_EMAIL}`}
              className="group mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#d9e4dd] transition-all duration-200 hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              <ZohoMailIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{PLACEHOLDER_EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar (Centered on mobile) */}
        <div
          data-footer-reveal
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-[#8da195] sm:mt-14 sm:flex-row sm:text-left"
        >
          <p>© 2026 CloverScale. All rights reserved.</p>

          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors duration-200 hover:text-emerald-300"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </FooterSpotlight>
  );
}
