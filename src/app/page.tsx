import type { Metadata } from "next";
import { Render } from "@puckeditor/core/rsc";
import { editorConfig, type HomeData } from "@/lib/editor/config";
import { homeDefault } from "@/lib/editor/home-default";
import { loadPage } from "@/site-editor/store";
import { CANONICAL_NAP, RSS_ALTERNATE, SITE_URL } from "@/lib/seo/constants";
import { withSocialMeta } from "@/lib/seo/metadata";

// Sections come from the page editor (/edit). Publishing refreshes the page at once;
// this is only the fallback refresh.
export const revalidate = 300;

export const metadata: Metadata = withSocialMeta({
  title: "Remodeling & Roofing in Chadds Ford, PA | DiFiore Builders",
  description:
    "Family-owned, licensed and insured contractor in Chadds Ford, PA since 2003: roofing, siding, additions, kitchens, baths and renovations at an agreed-upon price.",
  alternates: {
    canonical: `${SITE_URL}/`,
    ...RSS_ALTERNATE,
  },
});

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${SITE_URL}/#organization`,
  name: "DiFiore Builders Inc.",
  url: SITE_URL,
  telephone: CANONICAL_NAP.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: CANONICAL_NAP.streetAddress,
    addressLocality: CANONICAL_NAP.city,
    addressRegion: CANONICAL_NAP.region,
    postalCode: CANONICAL_NAP.postalCode,
    addressCountry: CANONICAL_NAP.country,
  },
  areaServed: ["Chadds Ford, PA", "Glen Mills, PA", "West Chester, PA", "Wilmington, DE"],
  foundingDate: "2003",
  slogan: "Quality work from the foundation to the roof",
  hasMap: "https://maps.google.com/?cid=6537379050061718332",
  sameAs: [
    "https://maps.google.com/?cid=6537379050061718332",
    "https://www.yelp.com/biz/difiore-builders-chadds-ford-3",
    "https://nextdoor.com/pages/difiore-builders-inc-claymont-de/",
    "https://www.houzz.com/professionals/general-contractors/difiore-builders-inc-pfvwus-pf~1479707423",
    "https://www.bbb.org/us/pa/chadds-ford/profile/general-contractor/difiore-builders-inc-0241-191952896",
    "https://www.instagram.com/difiorebuilders/"
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "DiFiore Builders",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const localBusinessJson = JSON.stringify(localBusinessJsonLd);
const websiteJson = JSON.stringify(websiteJsonLd);

export default async function Page() {
  const data = await loadPage("home", homeDefault);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: localBusinessJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJson }} />
      <Render config={editorConfig} data={data as HomeData} />
    </>
  );
}
