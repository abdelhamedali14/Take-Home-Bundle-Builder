import type { FC } from "react";
import type { Variant } from "@/types/product";
import { selectionKey } from "@/data/catalog";
import { useBuilderStore } from "@/store/useBuilderStore";
import { strings } from "@/i18n";

interface VariantSelectorProps {
  productId: string;
  variants: Variant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export const VariantSelector: FC<VariantSelectorProps> = ({
  productId,
  variants,
  activeVariantId,
  onSelect,
}) => {
  const quantities = useBuilderStore((s) => s.quantities);

  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="radiogroup"
      aria-label={strings.a11y.color}
    >
      {variants.map((variant) => {
        const active = variant.id === activeVariantId;
        const hasQty =
          (quantities[selectionKey(productId, variant.id)] ?? 0) > 0;
        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={variant.colorName}
            onClick={() => onSelect(variant.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-button border px-2 py-1 text-xs font-medium transition-colors ${
              active
                ? "border-brand text-ink"
                : "border-line text-ink-muted hover:border-line-strong"
            }`}
          >
            <span
              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
              style={{ backgroundColor: variant.swatchHex }}
            />
            {variant.colorName}
            {hasQty && (
              <span className="ml-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            )}
          </button>
        );
      })}
    </div>
  );
};
