import Link from "next/link";
import type { ReactNode } from "react";

export type AreaLink = { label: string; href: string };

export const serviceAreasDefaults = {
  heading: "Service Areas We Prioritize",
  text: "We actively serve Chadds Ford, Glen Mills, West Chester, and Wilmington, DE with roofing and siding, kitchen and bath remodeling, additions, basement finishing, and general construction.",
  mainLink: { label: "Explore all service areas", href: "/service-areas" },
  links: [
    { label: "Chadds Ford", href: "/chadds-ford" },
    { label: "Glen Mills", href: "/glen-mills" },
    { label: "West Chester", href: "/west-chester" },
    { label: "Wilmington, DE", href: "/wilmington-de" },
  ] as AreaLink[],
};

type Props = {
  heading?: ReactNode;
  text?: ReactNode;
  mainLink?: AreaLink;
  links?: AreaLink[];
};

export default function ServiceAreas(props: Props = {}) {
  const { heading, text, mainLink, links } = { ...serviceAreasDefaults, ...props };
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-2xl border border-white/10 bg-zinc-900/45 p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">{heading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {mainLink?.href ? (
            <Link href={mainLink.href} className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-amber-300">
              {mainLink.label}
            </Link>
          ) : null}
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
