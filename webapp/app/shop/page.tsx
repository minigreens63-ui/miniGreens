import type { Metadata } from "next";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import Link from "next/link";
import { ArrowDown, ArrowRight, Repeat } from "@phosphor-icons/react/dist/ssr";
import { HomeProductCard } from "@/components/home/HomeProductCard";
import { ShopFilterChips } from "@/components/ShopFilterChips";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { resolveProductImage } from "@/lib/productImages";
import { categoryCopy, VISIBLE_CATEGORY_SLUGS } from "@/lib/categories";
import { FOREST, Note, PAPER, TornEdge, TornPhoto, condensed, serif } from "@/components/story/primitives";
import { SITE_URL } from "@/lib/site";
import { BRAND_OG_IMAGE } from "@/lib/brand";
// Handwritten aside in the hero, per category.
const HERO_NOTES: Record<string, string[]> = {
  "tea-blends": ["Steep it.", "Sip it.", "Feel it."],
  microgreens: ["Cut the", "morning", "it ships."],
  juices: ["Pressed", "at dawn."],
};
const DEFAULT_NOTE = ["Grown with", "care, cut", "to order."];



const TITLE = "Shop Microgreen Tea Blends | B2Greens";
const DESCRIPTION =
  "Order caffeine-free microgreen tea blends from B2Greens. Brewed fresh, pesticide-free and delivered across Bangalore.";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}): Promise<Metadata> {
  const { search } = await searchParams;
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/shop" },
    robots: search?.trim() ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url: "/shop",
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
}

export const revalidate = 60;

type ProductRow = {
  slug: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  images: string[] | null;
  category_id: string | null;
  rating: number | null;
  review_count: number | null;
};

const CATALOG_TTL_MS = 60_000;
let catalogCache: { at: number; value: Promise<{ categories: any[] | null; products: any[] | null }> } | null = null;

/**
 * /shop reads searchParams so it renders per request; without this every visit made two Supabase
 * round-trips. Reuse the result for 60s within a server instance (same freshness as the old ISR).
 */
function getShopCatalog() {
  if (catalogCache && Date.now() - catalogCache.at < CATALOG_TTL_MS) return catalogCache.value;
  const supabase = createSupabasePublicClient();
  const value = Promise.all([
    supabase
      .from("categories")
      .select("id, slug, name, description")
      .eq("is_active", true)
      .order("sort_order")
      .order("name"),
    supabase
      .from("products")
      .select(
        "slug, name, description, price, original_price, images, category_id, rating, review_count",
      )
      .eq("is_available", true)
      .order("is_featured", { ascending: false })
      .order("name"),
  ]).then(([c, p]) => {
    if (c.error || p.error) catalogCache = null;
    return { categories: c.data, products: p.data };
  });
  catalogCache = { at: Date.now(), value };
  return value;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;
  const { categories, products } = await getShopCatalog();

  // For now the webapp only showcases tea blends; see VISIBLE_CATEGORY_SLUGS.
  const cats = (categories ?? []).filter((c) => VISIBLE_CATEGORY_SLUGS.includes(c.slug));
  const catById = new Map(cats.map((c) => [c.id, c]));
  // Products in a category the admin has hidden, or outside the visible set, are hidden with it.
  const rows = ((products ?? []) as ProductRow[]).filter(
    (p) => p.category_id && catById.has(p.category_id),
  );
  const catBySlug = new Map(cats.map((c) => [c.slug, c]));

  const chipCats = cats
    .filter((c) => rows.some((p) => p.category_id === c.id));

  const activeSlug = category && catBySlug.has(category) ? category : null;
  const byCategory = activeSlug
    ? rows.filter((p) => catById.get(p.category_id ?? "")?.slug === activeSlug)
    : rows;

  const query = search?.trim().toLowerCase();
  const visible = query
    ? byCategory.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.description ?? "").toLowerCase().includes(query),
      )
    : byCategory;

  const copy = categoryCopy(activeSlug ? (catBySlug.get(activeSlug) ?? null) : null);

  const note = (activeSlug && HERO_NOTES[activeSlug]) || DEFAULT_NOTE;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: TITLE,
  itemListElement: rows.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}/shop/${p.slug}`,
    name: p.name,
  })),
};
  return (
    <div style={{ backgroundColor: PAPER }}>
      {/* Hero */}
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
  }}
/>
      <section className="relative isolate min-h-[520px] overflow-hidden lg:min-h-[600px]">
        <ResponsivePicture
          mobileSrc="/images/story/bannermobile.webp"
          desktopSrc="/images/story/shopbannerpc.webp"
          alt="A B2Greens Root & Leaf Balance tea tin and cup on a wooden table above misty tea hills at sunrise"
          className="absolute inset-0 -z-10 block"
          imgClassName="object-cover object-[center_30%] md:object-[70%_center] lg:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f6f1e3]/90 via-[#f6f1e3]/60 to-transparent lg:hidden" />
        <div
          className="absolute inset-0 -z-10 hidden lg:block"
          style={{ background: "radial-gradient(ellipse 36% 52% at 26% 42%, rgba(249,244,231,0.7), transparent 72%)" }}
        />

        <Note
          lines={note}
          className="right-[6vw] top-[14%] -rotate-[12deg] text-[2rem] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] lg:text-[2.4rem]"
        />

        <div className="relative px-6 pb-36 pt-14 md:px-10 lg:pl-[12vw] lg:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#233021]">{copy.eyebrow}</p>
          <h1
            className={`${serif.className} mt-2 max-w-3xl text-6xl font-bold leading-[0.95] lg:text-[5.25rem]`}
            style={{ ...condensed, color: FOREST }}
          >
            {copy.title}
            {copy.accent && (
              <>
                <br />
                {copy.accent}
              </>
            )}
          </h1>
          <p className="mt-5 max-w-[27rem] text-[15px] leading-relaxed text-[#2f352c]">{copy.blurb}</p>
          <a href="#products" className="group mt-8 inline-flex items-center gap-4">
            <span
              className="flex size-12 items-center justify-center rounded-full text-white transition-transform group-hover:translate-y-0.5"
              style={{ backgroundColor: FOREST }}
            >
              <ArrowDown size={20} weight="bold" />
            </span>
            <span className="text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] text-[#1f2a1c]">
              Browse
              <br />
              the harvest
            </span>
          </a>
        </div>

        <TornEdge seed={41} className="-bottom-[3px]" />
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-20 pt-8 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ShopFilterChips categories={chipCats} active={activeSlug} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2b3327]/70">
            {visible.length} {visible.length === 1 ? "product" : "products"}
            {query ? ` for “${search}”` : ""}
          </p>
        </div>

        {visible.length === 0 ? (
          <p className="mt-14 text-[15px] text-[#3a4135]">
            {query ? `No products match "${search}".` : "No products in this category yet."}
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {visible.map((product) => (
              <HomeProductCard
                key={product.slug}
                product={{
                  slug: product.slug,
                  name: product.name,
                  description: product.description,
                  price: Number(product.price),
                  originalPrice:
                    product.original_price != null ? Number(product.original_price) : null,
                  image: resolveProductImage(product.slug, product.images),
                  rating: product.rating,
                  reviewCount: product.review_count,
                  category: catById.get(product.category_id ?? "")?.slug ?? null,
                  categoryName: catById.get(product.category_id ?? "")?.name ?? null,
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Subscription nudge */}
      <section className="mx-auto max-w-6xl px-6 pb-28 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="relative lg:col-span-5">
            <TornPhoto
              src="/images/story/step-03-box.webp"
             alt="A kraft B2Greens box packed with trays of fresh pea shoots"
              seed={83}
              tilt={-1.5}
            />
            <Note
              lines={["Same greens,", "every week."]}
              desktopOnly
              className="-bottom-20 -left-8 -rotate-[11deg] text-[#29321f]"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex gap-5">
              <span
                className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full text-white shadow-md"
                style={{ backgroundColor: FOREST, boxShadow: `0 0 0 8px ${PAPER}` }}
              >
                <Repeat size={24} weight="fill" />
              </span>
              <div className="pt-1">
                <h2
                  className={`${serif.className} text-[2rem] font-semibold leading-tight`}
                  style={{ ...condensed, color: FOREST }}
                >
                  Never Run Out
                </h2>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2b3327]">
                  Subscribe &amp; get it weekly
                </p>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#3a4135]">
                  Put your favourites on repeat. Harvested the morning it ships, delivered free, and
                  you can skip or cancel any week.
                </p>
                <Link
                  href="/subscriptions"
                  className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2c4a26]"
                  style={{ backgroundColor: FOREST }}
                >
                  See Subscriptions
                  <ArrowRight size={15} weight="bold" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
