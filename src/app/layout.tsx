import { AnalyticsListener } from "@/components/AnalyticsListener";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ANALYTICS_CONFIG } from "@/lib/analytics/config";
import { Analytics } from '@vercel/analytics/react';
import Script from "next/script";
import { Suspense } from "react";
import { RSS_ALTERNATE, SITE_URL } from "@/lib/seo/constants";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Search Console ownership for difiorebuilders@gmail.com (URL-prefix property). Keep it, or the property unverifies.
  // Google tag verifies the Search Console property; keep it. The Bing tag (msvalidate.01) comes from
  // NEXT_PUBLIC_BING_SITE_VERIFICATION once set in Vercel: verifying Bing by tag lets IndexNow pings through
  // (they return 403 "UserForbiddedToAccessSite" while Bing only knows the site through the Search Console import).
  verification: {
    google: "WALc55TF2LLqz5pP2g3Oj5VsEsFWXufdaaymbU99WVs",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  title: {
    default: "DiFiore Builders | Home Remodeling and General Contractor in Chadds Ford, PA",
    template: "%s",
  },
  description: "Quality work from the foundation to the roof.",
  // Pages that set their own `alternates` (canonical) replace this; they re-add RSS_ALTERNATE where it matters.
  alternates: RSS_ALTERNATE,
  openGraph: {
    title: "DiFiore Builders",
    description:
      "Quality craftsmanship from the foundation to the roof — serving Chadds Ford, PA, Glen Mills, West Chester, and Wilmington since 2003.",
    url: SITE_URL,
    siteName: "DiFiore Builders",
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  // og:image and twitter:card come from metadata only (no hand-written <meta> tags), so they print once.
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { metaPixelId, ga4MeasurementId } = ANALYTICS_CONFIG;

  return (
    <html lang="en">
      <head>
        {metaPixelId && (
          <>
            <Script id="fb-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s){
                  if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)
                }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${metaPixelId}');
              `}
            </Script>
            <Script id="fb-pixel-pageview" strategy="afterInteractive">
              {`fbq('track', 'PageView');`}
            </Script>
          </>
        )}

        {ga4MeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
              async
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${ga4MeasurementId}', { send_page_view: false });
              `}
            </Script>
          </>
        )}
      </head>
      {/* No max-w on <main>; sections control their own width */}
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <Header />
        <Suspense fallback={null}>
          <AnalyticsListener />
        </Suspense>
        <main className="min-h-[60vh]">{children}</main>

        {/* Global prefooter */}

        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
