import type {
  Billing,
  Catalog,
  Product,
  SelectionKey,
  Step,
  StepId,
} from "@/types/product";
import rawCatalog from "./products.json";

/**
 * Single typed entry point to the product catalog.
 */
export const catalog = rawCatalog as unknown as Catalog;

export const products: Product[] = catalog.products;
export const steps: Step[] = catalog.steps;
export const currencySymbol = catalog.currencySymbol;
export const shipping = catalog.shipping;
export const financingTermMonths = catalog.financingTermMonths;

const productIndex = new Map(products.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return productIndex.get(id);
}

export function productsForStep(stepId: StepId): Product[] {
  return products.filter((p) => p.stepId === stepId);
}

/** First variant is the default active one for variant products. */
export function firstVariantId(product: Product): string | undefined {
  return product.variants?.[0]?.id;
}

/**
 * Selection key:

 */
export function selectionKey(
  productId: string,
  variantId?: string,
): SelectionKey {
  return variantId ? `${productId}::${variantId}` : productId;
}

/** Final (charged) unit price: the sale price when set, otherwise the base price. */
export function finalPrice(product: Product): number {
  return product.salePrice ?? product.basePrice;
}

/** "Save N%" badge text derived from the base/sale pair, or undefined if no sale. */
export function discountLabel(product: Product): string | undefined {
  if (product.salePrice === undefined || product.salePrice >= product.basePrice)
    return undefined;
  const percent = Math.floor((1 - product.salePrice / product.basePrice) * 100);
  return percent > 0 ? `Save ${percent}%` : undefined;
}

/** Suffix appended to a price, e.g. "/mo" for monthly-billed products. */
export function billingSuffix(billing: Billing | undefined): string {
  return billing === "monthly" ? "/mo" : "";
}

/** Round to cents — the single money-rounding rule for totals and display. */
export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Formats a numeric price with the catalog currency symbol. */
export function formatPrice(amount: number): string {
  const rounded = round2(amount);
  const isWhole = Number.isInteger(rounded);
  return `${currencySymbol}${isWhole ? rounded.toString() : rounded.toFixed(2)}`;
}

/**
 * Total quantity selected for a product across all of its variants (or its
 * single selection key when variant-less). Shared by the card's selected-state
 * border and the step header's "N selected" count so they can never disagree.
 */
export function productTotalQty(
  product: Product,
  quantities: Record<SelectionKey, number>,
): number {
  if (product.variants && product.variants.length > 0) {
    return product.variants.reduce(
      (sum, v) => sum + (quantities[selectionKey(product.id, v.id)] ?? 0),
      0,
    );
  }
  return quantities[selectionKey(product.id)] ?? 0;
}
