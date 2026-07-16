export function effectivePriceCents(product: { priceCents: number; offerPriceCents?: number | null }) {
  return product.offerPriceCents ?? product.priceCents;
}

export function isOnOffer(product: { offerPriceCents?: number | null }) {
  return product.offerPriceCents != null;
}
