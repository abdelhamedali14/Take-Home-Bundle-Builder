import { useMemo, type FC } from "react";
import type { Product } from "@/types/product";
import {
  billingSuffix,
  discountLabel,
  finalPrice,
  firstVariantId,
  selectionKey,
} from "@/data/catalog";
import { resolveImage } from "@/data/assets";
import { useBuilderStore } from "@/store/useBuilderStore";
import { strings } from "@/i18n";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { VariantSelector } from "./VariantSelector";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const quantities = useBuilderStore((s) => s.quantities);
  const activeVariantMap = useBuilderStore((s) => s.activeVariant);
  const setActiveVariant = useBuilderStore((s) => s.setActiveVariant);
  const increment = useBuilderStore((s) => s.increment);
  const decrement = useBuilderStore((s) => s.decrement);

  const hasVariants = !!product.variants && product.variants.length > 0;
  const activeVariantId = hasVariants
    ? (activeVariantMap[product.id] ?? firstVariantId(product)!)
    : undefined;
  const activeVariant = hasVariants
    ? product.variants!.find((v) => v.id === activeVariantId)
    : undefined;

  const activeKey = selectionKey(product.id, activeVariantId);
  const activeQty = quantities[activeKey] ?? 0;
  const min = product.min ?? 0;

  // Total across all variants drives the active-border styling.
  const totalQty = useMemo(() => {
    if (!hasVariants) return quantities[selectionKey(product.id)] ?? 0;
    return product.variants!.reduce(
      (sum, v) => sum + (quantities[selectionKey(product.id, v.id)] ?? 0),
      0,
    );
  }, [hasVariants, product, quantities]);

  const isActive = totalQty > 0;
  const badge = discountLabel(product);
  const suffix = billingSuffix(product.billing);
  const stepperLabel = activeVariant
    ? `${product.title}, ${activeVariant.colorName}`
    : product.title;

  return (
    <article
      className={`relative flex h-full flex-col rounded-card border-2 bg-surface p-4 transition-colors ${
        isActive ? "border-brand" : "border-line-brand"
      }`}
    >
      {badge && (
        <div className="absolute left-3 top-3 z-10">
          <Badge tone="discount">{badge}</Badge>
        </div>
      )}
      {product.required && (
        <div className="absolute right-3 top-3 z-10">
          <Badge tone="neutral">{strings.summary.required}</Badge>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 sm:flex-row lg:flex-col">
        <img
          src={resolveImage(activeVariant?.image ?? product.image)}
          alt={product.title}
          className="mx-auto h-28 w-28 shrink-0 object-contain sm:mx-0 lg:mx-auto"
          loading="lazy"
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-base font-semibold text-ink">{product.title}</h3>
          <p className="mt-1 text-sm leading-snug text-ink-muted">
            {product.description}
          </p>
          {product.learnMoreUrl && (
            <a
              href={product.learnMoreUrl}
              className="mt-1 inline-block text-sm font-semibold text-brand hover:text-brand-hover"
            >
              {strings.builder.learnMore}
            </a>
          )}

          {hasVariants && activeVariantId && (
            <div className="mt-3">
              <VariantSelector
                productId={product.id}
                variants={product.variants!}
                activeVariantId={activeVariantId}
                onSelect={(variantId) =>
                  setActiveVariant(product.id, variantId)
                }
              />
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2 pt-3">
            <QuantityStepper
              size="sm"
              value={activeQty}
              min={min}
              onIncrement={() => increment(activeKey)}
              onDecrement={() => decrement(activeKey)}
              label={stepperLabel}
            />
            <Price
              base={product.basePrice}
              final={finalPrice(product)}
              suffix={suffix}
              size="md"
              orientation="col"
              strikeTone="danger"
              finalTone="ink"
              align="end"
            />
          </div>
        </div>
      </div>
    </article>
  );
};
