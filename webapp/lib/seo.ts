import { SITE_URL } from "@/lib/site";
import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from "@/lib/delivery";

/** Make a site-relative path absolute; leave already-absolute URLs (e.g. Supabase storage) alone. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/** Trim to a meta-description length on a word boundary. */
export function clampDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trimEnd().replace(/[.,;:—-]+$/, "")}…`;
}

export type StockState = "InStock" | "PreOrder" | "OutOfStock";

/**
 * The site is harvested-to-order and does not block checkout on stock, so a
 * product with no stock on hand is still orderable (PreOrder). Only products
 * pulled from sale (`is_available = false`) are OutOfStock.
 */
export function stockState(opts: { available: boolean; stock: number | null | undefined }): StockState {
  if (!opts.available) return "OutOfStock";
  return (opts.stock ?? 0) > 0 ? "InStock" : "PreOrder";
}

export { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE };

/** Shipping details for the Offer, mirroring /shipping-policy. */
export function shippingDetailsJsonLd(price: number) {
  const fee = price >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: fee, currency: "INR" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN", addressRegion: "KA" },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
      transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
    },
  };
}
