"use client";

import { useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { HomeProductCard } from "@/components/home/HomeProductCard";
import { ShopFilterChips } from "@/components/ShopFilterChips";
import { Pagination } from "@/components/Pagination";
import type { HomeProduct } from "@/lib/homeProducts";

export const SHOP_PAGE_SIZE = 12;

/**
 * Filtering, search and paging happen here in the browser, so /shop itself stays a cacheable page
 * (reading searchParams on the server forced a fresh render, and Worker CPU, on every visit).
 * State lives in the URL: ?category=, ?search=, ?page=.
 */
export function ShopCatalog({
  products,
  categories,
}: {
  products: HomeProduct[];
  categories: { slug: string; name: string }[];
}) {
  const params = useSearchParams();
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);

  const category = params.get("category");
  const search = params.get("search")?.trim() ?? "";
  const activeSlug = category && categories.some((c) => c.slug === category) ? category : null;

  const q = search.toLowerCase();
  const visible = products.filter(
    (p) =>
      (!activeSlug || p.category === activeSlug) &&
      (!q || p.name.toLowerCase().includes(q) || (p.description ?? "").toLowerCase().includes(q)),
  );

  const totalPages = Math.max(1, Math.ceil(visible.length / SHOP_PAGE_SIZE));
  const requested = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Math.min(Math.max(Number.isFinite(requested) ? requested : 1, 1), totalPages);
  const items = visible.slice((page - 1) * SHOP_PAGE_SIZE, page * SHOP_PAGE_SIZE);

  function goTo(next: number) {
    const sp = new URLSearchParams(params.toString());
    if (next > 1) sp.set("page", String(next));
    else sp.delete("page");
    const qs = sp.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ShopFilterChips categories={categories} active={activeSlug} />
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2b3327]/70">
          {visible.length} {visible.length === 1 ? "product" : "products"}
          {q ? ` for “${search}”` : ""}
          {totalPages > 1 ? ` · page ${page} of ${totalPages}` : ""}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="mt-14 text-[15px] text-[#3a4135]">
          {q ? `No products match "${search}".` : "No products in this category yet."}
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={goTo} className="mt-12" />
    </div>
  );
}
