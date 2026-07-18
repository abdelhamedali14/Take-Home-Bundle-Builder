import type { FC } from "react";
import { formatPrice } from "@/data/catalog";
import { resolveImage } from "@/data/assets";
import { useTotals } from "@/store/selectors";
import { format, strings } from "@/i18n";
import { Price } from "@/components/ui/Price";
import { CheckoutButton } from "./CheckoutButton";
import { SaveForLaterButton } from "./SaveForLaterButton";

/** Undiscounted shipping cost shown struck-through next to "FREE" (Figma). */
const SHIPPING_PRICE = 5.99;

export const BottomPanel: FC = () => {
  const totals = useTotals();
  const empty = totals.final <= 0;
  const monthly = totals.final / 12;

  return (
    <div className="space-y-4 border-t border-line pt-4 md:mt-0 md:border-t-0 md:pt-0 lg:mt-4 lg:border-t lg:pt-4 xl:mt-0 xl:border-t-0 xl:pt-0">
      {/* Free-shipping row — exact Figma delivery icon (green #0AA288 on a white tile). */}
      <div className="flex items-center gap-3">
        <img
          src={resolveImage("Wyze Sense Keypad.svg")}
          alt=""
          className="h-9 w-9 shrink-0"
        />
        <span className="flex-1 text-sm font-medium text-ink">
          {strings.summary.shipping}
        </span>
        <Price
          base={SHIPPING_PRICE}
          final={0}
          size="sm"
          strikeTone="muted"
          finalTone="brand"
          align="end"
        />
      </div>

      <div className="flex items-center gap-3 rounded-card bg-surface-sunken p-3">
        <img
          src={resolveImage("Satisfaction Badge-05 1.svg")}
          alt=""
          className="h-12 w-12 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink">
            {strings.summary.returnsTitle}
          </p>
          <p className="mt-0.5 text-xs leading-snug text-ink-muted">
            {strings.summary.returnsBody}
          </p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="w-fit rounded-[4px] bg-brand px-2.5 py-1 text-xs font-semibold text-white">
            {format(strings.summary.financing, {
              amount: formatPrice(monthly),
            })}
          </span>
          <span className="text-sm text-ink-muted">
            {strings.summary.total}
          </span>
        </div>
        <Price
          base={totals.preDiscount}
          final={totals.final}
          size="lg"
          strikeTone="muted"
          finalTone="brand"
          align="end"
        />
      </div>

      {totals.savings > 0 && (
        <p className="text-center text-sm font-semibold text-success">
          {format(strings.summary.savingsBanner, {
            amount: formatPrice(totals.savings),
          })}
        </p>
      )}

      <div className="space-y-2">
        <CheckoutButton total={totals.final} disabled={empty} />
        <div className="text-center">
          <SaveForLaterButton />
        </div>
      </div>
    </div>
  );
};
