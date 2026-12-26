import Image from "next/image";
import { HeroText } from "@/components/animations/HeroText";

/**
 * Full-width Hero Banner immediately below the floating navbar,
 * with left-side editorial typography and GSAP reveal.
 */
export function Hero() {
  return (
    <section
      aria-label="Hero Banner"
      className="relative w-full overflow-hidden bg-[#0b1210] h-[74vh] min-h-[500px] sm:h-[82vh] lg:h-[90vh] lg:min-h-[620px] lg:max-h-[960px]"
    >
      <Image
        src="/images/hero/hero.jpeg"
        alt="CloverScale founders"
        fill
        priority
        sizes="100vw"
        quality={92}
        className="object-cover object-[68%_18%] sm:object-[62%_18%] lg:object-[center_18%]"
      />

      {/* Left-side & edge scrims for strong text and navbar contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050706]/85 via-[#050706]/45 to-transparent sm:via-[#050706]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050706]/70 via-[#050706]/25 to-transparent"
      />

      <HeroText />
    </section>
  );
}
