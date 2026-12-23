import Image from "next/image";

/**
 * Full-width Hero Banner immediately below the floating navbar.
 */
export function Hero() {
  return (
    <section
      aria-label="Hero Banner"
      className="relative w-full overflow-hidden bg-[#0b1210] h-[68vh] min-h-[460px] sm:h-[78vh] lg:h-[90vh] lg:min-h-[620px] lg:max-h-[960px]"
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

      {/* Subtle top and bottom edge scrims for navbar legibility and clean transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050706]/55 via-[#050706]/15 to-transparent"
      />
    </section>
  );
}
