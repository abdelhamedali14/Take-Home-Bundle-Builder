/** The four accordion steps, in display order. */
export type StepId = "cameras" | "plan" | "sensors" | "protection";

/** Review-panel groupings. A product's `category` decides its subheading. */
export type Category = "cameras" | "plan" | "sensors" | "accessories";

/** One-time hardware vs. a recurring monthly subscription (the plan). */
export type Billing = "once" | "monthly";

/** A selectable color/variant of a product; tracked as its own line item. */
export interface Variant {
  id: string;
  colorName: string;
  swatchHex: string;
  image?: string;
}

export interface Product {
  id: string;
  category: Category;
  stepId: StepId;
  title: string;
  description: string;
  learnMoreUrl?: string;
  image: string;
  basePrice: number;
  salePrice?: number;
  billing?: Billing;
  min?: number;
  required?: boolean;
  variants?: Variant[];
  defaultQuantity: number;
}

export interface Step {
  id: StepId;
  index: number;
  title: string;
  icon: string;
}

/** Flat shipping offer shown in the review panel (struck-through when free). */
export interface ShippingOffer {
  basePrice: number;
  finalPrice: number;
}

/** Shape of `products.json`. */
export interface Catalog {
  currency: string;
  currencySymbol: string;
  shipping: ShippingOffer;
  /** Term used for the "as low as $X/mo" financing chip. */
  financingTermMonths: number;
  steps: Step[];
  products: Product[];
}

export type SelectionKey = string;

/** A fully resolved line item for the review panel / totals math. */
export interface LineItem {
  key: SelectionKey;
  productId: string;
  variantId?: string;
  category: Category;
  title: string;
  variantLabel?: string;
  swatchHex?: string;
  image: string;
  quantity: number;
  unitBasePrice: number;
  unitFinalPrice: number;
  billing: Billing;
  min: number;
  required: boolean;
}
