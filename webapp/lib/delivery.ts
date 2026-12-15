/** Single source of truth for delivery pricing (matches /shipping-policy). */
export const FREE_DELIVERY_THRESHOLD = 499;
export const DELIVERY_FEE = 35.49;

/** Free at or above the threshold (cart subtotal before discounts); flat fee below. 0 for an empty cart. */
export function deliveryFeeFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}
