import type { Metadata } from "next";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { CANONICAL_NAP, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { withSocialMeta } from "@/lib/seo/metadata";
import { business, faq, fillTokens } from "@/lib/content";

const CHARLOTTE_PHONE_DISPLAY = business.charlottePhoneDisplay;
const CHARLOTTE_PHONE_TEL = `tel:${business.charlottePhoneE164}`;

export const metadata: Metadata = withSocialMeta({
  title: "Frequently Asked Questions | DiFiore Builders",
  description:
    "Straight answers about DiFiore Builders: licensed and insured, family-owned since 2003, serving PA, DE and the Charlotte, NC area, and how estimates work.",
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
});

type Faq = {
  question: string;
  /** Direct one-sentence answer; answer engines quote this first. */
  answer: string;
  /** Supporting detail, all taken from facts already published on the site. */
  detail?: string;
  links?: { href: string; label: string }[];
};

// Every answer restates something the site already says (our-story, contact, services,
// project calculator, Charlotte / Concord-Kannapolis pages, blog FAQs). No new claims.
const SECTIONS: { heading: string; faqs: Faq[] }[] = faq.sections.map((section) => ({
  heading: section.heading,
  faqs: section.faqs.map((item: Faq) => ({
    ...item,
    answer: fillTokens(item.answer),
    detail: item.detail ? fillTokens(item.detail) : undefined,
  })),
}));

const ALL_FAQS = SECTIONS.flatMap((section) => section.faqs);

export default function FaqPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  const faqLd = {
    ...faqSchema(
      ALL_FAQS.map((faq) => ({
        question: faq.question,
        answer: faq.detail ? `${faq.answer} ${faq.detail}` : faq.answer,
      })),
    ),
    url: `${SITE_URL}/faq`,
    about: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <SeoJsonLd data={breadcrumb} />
      <SeoJsonLd data={faqLd} />
      <section className="mx-auto max-w-4xl px-4 py-16 md:py-20">
        <header className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">FAQ</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            DiFiore Builders is a family-owned, licensed and insured general contractor based in Chadds Ford, PA,
            serving southeastern Pennsylvania and Wilmington, DE since 2003, with Charlotte-area work in Concord and
            Kannapolis, NC.
          </p>
        </header>

        {SECTIONS.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="text-2xl font-semibold text-white">{section.heading}</h2>
            <div className="mt-5 space-y-4">
              {section.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-zinc-900/45 p-5 md:p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-zinc-200">{faq.answer}</p>
                  {faq.detail ? (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{faq.detail}</p>
                  ) : null}
                  {faq.links?.length ? (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {faq.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-semibold text-white">Still have a question?</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            Pennsylvania and Delaware:{" "}
            <a href={`tel:${CANONICAL_NAP.phoneE164}`} className="font-semibold text-amber-300 hover:underline">
              {CANONICAL_NAP.phoneDisplay}
            </a>
            . Charlotte, NC area:{" "}
            <a href={CHARLOTTE_PHONE_TEL} className="font-semibold text-amber-300 hover:underline">
              {CHARLOTTE_PHONE_DISPLAY}
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-amber-400"
            >
              Contact DiFiore Builders
            </Link>
            <Link
              href="/project-calculator"
              className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Get a rough cost range
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
