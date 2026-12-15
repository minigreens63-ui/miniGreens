import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeHero } from "@/components/home/HomeHero";
import { Bestsellers, BestsellersSkeleton } from "@/components/home/Bestsellers";
import { FindYourBlend } from "@/components/home/FindYourBlend";
import { FarmStory } from "@/components/home/FarmStory";
// import { SignatureProduct } from "@/components/home/SignatureProduct"; // hidden for now
import { SumamSection } from "@/components/home/SumamSection";
import { TrustPromise } from "@/components/home/TrustPromise";
import { TestimonialsSection } from "@/components/ui/testimonials-6";
import { TESTIMONIALS } from "@/lib/testimonials";
import { GiftOrdersBanner } from "@/components/home/GiftOrdersBanner";
// import { JoinSection } from "@/components/home/JoinSection"; // hidden for now
import { StickyShopBar } from "@/components/home/StickyShopBar";
import { SubscriptionTeaser } from "@/components/SubscriptionTeaser";
import { SITE_URL } from "@/lib/site";
import { BRAND_CLAIM_SHORT, BRAND_OG_IMAGE } from "@/lib/brand";

export const revalidate = 60;

const TITLE = "B2Greens | Microgreen Tea Blends, Fresh from Bangalore";
const DESCRIPTION =
  "Shop caffeine-free microgreen tea blends from B2Greens. Pesticide-free, plastic-free, grown in Bangalore and delivered fresh to your door.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "B2Greens",
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: BRAND_OG_IMAGE, width: 1200, height: 630, alt: "B2Greens microgreen tea blends" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [BRAND_OG_IMAGE],
  },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "B2Greens",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`, // ← real path to logo
      sameAs: [
        // new social URLs: instagram, linkedin, etc.
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "B2Greens",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
export default function Home() {
  return (
    <div className="bg-(--color-cream)">
       <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
      <HomeHero />
      <Suspense fallback={<BestsellersSkeleton />}>
        <Bestsellers />
      </Suspense>
      <Suspense fallback={<div className="min-h-[560px] bg-white" />}>
        <FindYourBlend />
      </Suspense>
      <SubscriptionTeaser />
      {/* Hidden for now; re-enable once ready to showcase a signature product again. */}
      {/* <Suspense fallback={<div className="min-h-[520px] bg-(--color-cream)" />}>
        <SignatureProduct />
      </Suspense> */}
      <FarmStory />
      <SumamSection />
      <TrustPromise />
      <TestimonialsSection testimonials={TESTIMONIALS} />
      <GiftOrdersBanner />
      {/* <JoinSection /> */}
      <StickyShopBar />
    </div>
  );
}
