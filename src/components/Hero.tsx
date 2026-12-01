"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { heroBackground } from "@/lib/theme";
import TrustedBadges from "@/components/TrustedBadges";
import { business, hero } from "@/lib/content";

const BUTTON_STYLES: Record<string, string> = {
  primary: "rounded-md bg-amber-500 px-5 py-2.5 text-[15px] font-semibold text-zinc-900 shadow hover:bg-amber-400",
  outline: "rounded-md border border-white/55 bg-black/20 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-white/10",
};

/** Split the quote so its second half can wrap as a unit on phones. */
function splitQuote(quote: string): [string, string] {
  const words = quote.split(" ");
  const cut = Math.max(1, words.length - 4);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export type HeroButton = { label: string; href: string; style: string };
export type HeroProps = {
  /** Text props can arrive as inline-edit nodes inside the page editor. */
  headline?: ReactNode;
  quote?: string;
  subline?: ReactNode;
  buttons?: HeroButton[];
  image?: string;
};

export default function Hero({
  headline = hero.headline,
  quote = hero.quote,
  subline = hero.subline,
  buttons = hero.buttons,
  image,
}: HeroProps = {}) {
  const heroBg = heroBackground;
  const [quoteStart, quoteEnd] = splitQuote(quote);

  return (
    <section
      className="relative isolate min-h-[72svh] md:min-h-[84svh] w-full overflow-hidden"
      aria-label="Hero"
      style={
        {
          "--hero-bg-mobile": heroBg.positions.mobile,
          "--hero-bg-md": heroBg.positions.tablet,
          "--hero-bg-lg": heroBg.positions.desktop,
        } as CSSProperties
      }
    >
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div className="relative h-full w-full">
          <div className="h-full w-full max-w-full overflow-hidden">
            <Image
              src={image || heroBg.imageSrc}
              alt="Exterior renovation by DiFiore Builders"
              priority
              width={1200}
              height={800}
              className="hero-background-image h-full w-full object-cover transition-[object-position] duration-500"
            />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[rgba(4,8,16,0.12)]" />
        </div>
      </div>

      {/* Phones: the quote sits in the flow above the headline so it can't overlap the H1. */}
      <div className="relative z-10 px-6 pt-[4vh] text-center sm:absolute sm:top-[5vh] sm:right-[4%] sm:px-0 sm:pt-0 sm:text-right md:right-[3%] lg:right-[5%]">
        <span className="mx-auto block max-w-[260px] sm:mx-0 text-[clamp(16px,3.2vw,28px)] font-semibold leading-snug text-white drop-shadow-[0_4px_16px_rgba(0,0,0,.45)] md:max-w-none md:whitespace-nowrap">
          “{quoteStart}{" "}
          <span className="block whitespace-nowrap sm:inline">{quoteEnd}”</span>
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid min-h-[72svh] md:min-h-[84svh] place-items-center">
          <div className="w-full translate-y-[3vh] text-center sm:translate-y-[5vh] md:translate-y-[7vh]">
            <h1 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-amber-300 drop-shadow-[0_2px_8px_rgba(0,0,0,.6)] sm:mb-4 sm:text-[15px]">
              Remodeling &amp; Roofing in Chadds Ford, PA
            </h1>
            <p className="font-serif text-[clamp(40px,6vw,72px)] font-black leading-[1.04] tracking-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,.45)]">
              {headline}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12 sm:gap-5">
              {buttons.map((button) => (
                <Link
                  key={button.href + button.label}
                  href={button.href}
                  className={BUTTON_STYLES[button.style] ?? BUTTON_STYLES.outline}
                >
                  {button.label}
                </Link>
              ))}
            </div>

            <a
              href={`tel:${business.phoneE164}`}
              className="mt-8 inline-flex items-center justify-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-amber-300/90 hover:text-amber-300 sm:mt-9 sm:text-[14px]"
            >
              Call now {business.phoneDisplay}
            </a>
            <p className="mt-5 mx-auto max-w-[680px] text-[17px] font-bold leading-relaxed text-white/90 sm:text-[20px]">
              {subline}
            </p>
            <TrustedBadges compact className="pt-12" />
          </div>
        </div>
      </div>
    </section>
  );
}
