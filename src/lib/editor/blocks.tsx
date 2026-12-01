import Link from "next/link";
import type { ReactNode } from "react";
import Hero, { type HeroButton } from "@/components/Hero";
import PillarsSection from "@/components/home/PillarsSection";
import type { Pillar } from "@/lib/home-sections";
import AboutSection from "@/components/home/AboutSection";
import ServicesIntro from "@/components/ServicesIntro";
import Services, { type Band } from "@/components/Services";
import ServiceAreas, { type AreaLink } from "@/components/home/ServiceAreas";
import LazyReviews from "@/components/home/LazyReviews";
import HomeContactSection from "@/components/HomeContactSection";

/**
 * DiFiore homepage sections as editor blocks. Each one renders the site's own component,
 * so an edited page looks exactly like the hand-built one. Lists of plain strings are
 * stored as { text } objects because the editor's list fields hold objects.
 */

type Text = { text: string };
const texts = (items: Text[] = []) => items.map((item) => item.text).filter(Boolean);

export type HeroBlockProps = { headline: string; quote: string; subline: string; image: string; buttons: HeroButton[] };
export const HeroBlock = (props: HeroBlockProps) => <Hero {...props} />;

export type PillarsBlockProps = { pillars: Pillar[] };
export const PillarsBlock = ({ pillars }: PillarsBlockProps) => (
  <section className="mt-16 mb-16 md:mt-24 md:mb-24">
    <PillarsSection pillars={pillars} />
  </section>
);

export type AboutBlockProps = {
  badge: string;
  heading: string;
  paragraphOne: string;
  paragraphTwo: string;
  image: string;
  imageAlt: string;
  caption: string;
};
export const AboutBlock = (props: AboutBlockProps) => (
  <section className="mt-8 md:mt-12">
    <AboutSection {...props} />
  </section>
);

export type ServicesIntroBlockProps = { heading: string; text: string };
export const ServicesIntroBlock = (props: ServicesIntroBlockProps) => <ServicesIntro {...props} />;

export type EditorBand = Omit<Band, "id" | "tagline" | "features"> & { id?: string; tagline: Text[]; features: Text[] };
export type ServicesBlockProps = { bands: EditorBand[] };
export const toEditorBand = (band: Band): EditorBand => ({
  ...band,
  tagline: band.tagline.map((text) => ({ text })),
  features: band.features.map((text) => ({ text })),
});
export const ServicesBlock = ({ bands }: ServicesBlockProps) => (
  <Services
    bands={(bands ?? []).map((band, index) => ({
      ...band,
      id: band.id || `service-${index}`,
      tagline: texts(band.tagline),
      features: texts(band.features),
      bg: (band.bg ?? []).filter((photo) => photo.src),
    }))}
  />
);

export type ServiceAreasBlockProps = { heading: string; text: string; mainLink: AreaLink; links: AreaLink[] };
export const ServiceAreasBlock = (props: ServiceAreasBlockProps) => <ServiceAreas {...props} />;

export const ReviewsBlock = () => <LazyReviews />;
export const ContactBlock = () => <HomeContactSection />;

export type TextBlockProps = { heading: string; text: string; buttonLabel: string; buttonLink: string };
export const TextBlock = ({ heading, text, buttonLabel, buttonLink }: TextBlockProps) => (
  <section className="mx-auto max-w-4xl px-4 py-12 text-center text-white md:py-16">
    {heading ? <h2 className="font-serif text-3xl font-extrabold tracking-tight md:text-4xl">{heading as ReactNode}</h2> : null}
    {text ? <p className="mx-auto mt-4 max-w-3xl whitespace-pre-line text-[17px] leading-relaxed text-zinc-200">{text as ReactNode}</p> : null}
    {buttonLabel && buttonLink ? (
      <Link
        href={buttonLink}
        className="mt-6 inline-block rounded-md bg-amber-500 px-5 py-2.5 text-[15px] font-semibold text-zinc-900 shadow hover:bg-amber-400"
      >
        {buttonLabel}
      </Link>
    ) : null}
  </section>
);
