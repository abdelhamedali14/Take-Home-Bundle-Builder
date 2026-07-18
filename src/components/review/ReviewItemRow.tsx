import type { FC } from "react";
import type { LineItem } from "@/types/product";
import { billingSuffix } from "@/data/catalog";
import { resolveImage } from "@/data/assets";
import { useBuilderStore } from "@/store/useBuilderStore";
import { strings } from "@/i18n";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

interface ReviewItemRowProps {
  item: LineItem;
}

export const ReviewItemRow: FC<ReviewItemRowProps> = ({ item }) => {
  const increment = useBuilderStore((s) => s.increment);
  const decrement = useBuilderStore((s) => s.decrement);

  const label = item.variantLabel
    ? `${item.title}, ${item.variantLabel}`
    : item.title;
  const isMonthly = item.billing === "monthly";
  // Monthly items show a per-unit /mo price; one-time items show the line total.
  const base = isMonthly
    ? item.unitBasePrice
    : item.unitBasePrice * item.quantity;
  const final = isMonthly
    ? item.unitFinalPrice
    : item.unitFinalPrice * item.quantity;

  return (
    <li className="flex items-center gap-2 py-3 sm:gap-3">
      <img
        src={resolveImage(item.image)}
        alt=""
        className="h-10 w-10 shrink-0 rounded-chip bg-surface object-contain p-0.5 sm:h-11 sm:w-11"
      />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium leading-snug text-ink">
          {item.title}
          {item.required && (
            <span className="ml-1 text-xs font-normal text-ink-subtle">
              ({strings.summary.required})
            </span>
          )}
        </p>
        {item.variantLabel && (
          <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-ink-muted">
            {item.swatchHex && (
              <span
                className="h-3 w-3 rounded-full border border-black/10"
                style={{ backgroundColor: item.swatchHex }}
              />
            )}
            {item.variantLabel}
          </span>
        )}
      </div>

      <QuantityStepper
        size="sm"
        value={item.quantity}
        min={item.min}
        onIncrement={() => increment(item.key)}
        onDecrement={() => decrement(item.key)}
        label={label}
      />

      <div className="shrink-0 text-right">
        <Price
          base={base}
          final={final}
          suffix={billingSuffix(item.billing)}
          size="sm"
          orientation="col-xl-row"
          strikeTone="muted"
          finalTone="brand"
          align="end"
        />
      </div>
    </li>
  );
};
