import { useMemo } from "react";
import type { Category, LineItem, SelectionKey, StepId } from "@/types/product";
import {
  finalPrice,
  products,
  productTotalQty,
  round2,
  selectionKey,
} from "@/data/catalog";
import { strings } from "@/i18n";
import { useBuilderStore } from "./useBuilderStore";

export const CATEGORY_ORDER: Category[] = [
  "cameras",
  "sensors",
  "accessories",
  "plan",
];
export const CATEGORY_LABEL: Record<Category, string> = strings.review.groups;

export interface Totals {
  preDiscount: number;
  final: number;
  savings: number;
  monthly: number;
}

export interface LineItemGroup {
  category: Category;
  label: string;
  items: LineItem[];
}

/**
 * Resolve every selection with quantity > 0 into a flat list of line items,
 * preserving catalog + variant order. Each variant is a distinct line item.
 */
export function buildLineItems(
  quantities: Record<SelectionKey, number>,
): LineItem[] {
  const items: LineItem[] = [];

  for (const product of products) {
    const shared = {
      productId: product.id,
      category: product.category,
      title: product.title,
      unitBasePrice: product.basePrice,
      unitFinalPrice: finalPrice(product),
      billing: product.billing ?? ("once" as const),
      min: product.min ?? 0,
      required: product.required ?? false,
    };

    if (product.variants && product.variants.length > 0) {
      for (const variant of product.variants) {
        const key = selectionKey(product.id, variant.id);
        const quantity = quantities[key] ?? 0;
        if (quantity <= 0) continue;
        items.push({
          ...shared,
          key,
          variantId: variant.id,
          variantLabel: variant.colorName,
          swatchHex: variant.swatchHex,
          image: variant.image ?? product.image,
          quantity,
        });
      }
    } else {
      const key = selectionKey(product.id);
      const quantity = quantities[key] ?? 0;
      if (quantity <= 0) continue;
      items.push({ ...shared, key, image: product.image, quantity });
    }
  }

  return items;
}

export function groupLineItems(items: LineItem[]): LineItemGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABEL[category],
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

export function computeTotals(items: LineItem[]): Totals {
  let preDiscount = 0;
  let final = 0;
  let monthly = 0;
  for (const item of items) {
    if (item.billing === "monthly") {
      monthly += item.unitFinalPrice * item.quantity;
      continue;
    }
    preDiscount += item.unitBasePrice * item.quantity;
    final += item.unitFinalPrice * item.quantity;
  }
  return {
    preDiscount: round2(preDiscount),
    final: round2(final),
    savings: round2(preDiscount - final),
    monthly: round2(monthly),
  };
}

/* ----------------------------- React hooks ----------------------------- */

export function useLineItems(): LineItem[] {
  const quantities = useBuilderStore((s) => s.quantities);
  return useMemo(() => buildLineItems(quantities), [quantities]);
}

export function useGroupedLineItems(): LineItemGroup[] {
  const items = useLineItems();
  return useMemo(() => groupLineItems(items), [items]);
}

export function useTotals(): Totals {
  const items = useLineItems();
  return useMemo(() => computeTotals(items), [items]);
}

/**
 * Number of distinct products selected within a step (a product counts once even
 * if it has several variants or a quantity > 1) — matches the "N selected" label.
 * Returns a primitive from the selector, so Zustand re-renders the header only
 * when the count itself changes — not on every unrelated quantity mutation.
 */
export function useStepSelectedCount(stepId: StepId): number {
  return useBuilderStore((s) => {
    let count = 0;
    for (const product of products) {
      if (product.stepId !== stepId) continue;
      if (productTotalQty(product, s.quantities) > 0) count += 1;
    }
    return count;
  });
}
