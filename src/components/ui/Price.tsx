import type { FC } from 'react';
import { formatPrice } from '@/data/catalog';
import { strings } from '@/i18n';

interface PriceProps {
  /** Price before discount. */
  base: number;
  /** Price after discount. When equal to `base`, no strikethrough is shown. 0 → "FREE". */
  final: number;
  /** Suffix such as "/mo" for monthly-billed items. */
  suffix?: string;
  size?: 'sm' | 'md' | 'lg';
  /**
   * 'col' stacks the original above the final (product cards / review rows).
   * 'col-xl-row' stacks on the narrow sidebar (medium, node 68-9663) but lays the
   * two prices out in a row on the full-width review panel (large, node 70-14135).
   */
  orientation?: 'row' | 'col' | 'col-xl-row';
  /** Colour of the struck-through original: red in cards, muted grey elsewhere. */
  strikeTone?: 'muted' | 'danger';
  /** Colour of the final price: dark in cards, brand purple in review/total. */
  finalTone?: 'ink' | 'brand';
  align?: 'start' | 'end';
}

const sizeClasses: Record<NonNullable<PriceProps['size']>, { final: string; base: string }> = {
  sm: { final: 'text-sm font-semibold', base: 'text-xs' },
  md: { final: 'text-base font-bold', base: 'text-sm' },
  lg: { final: 'text-2xl font-bold', base: 'text-sm' },
};

const strikeToneClasses = {
  muted: 'text-ink-subtle',
  danger: 'text-danger',
};

/** Displays a final price with the original struck through when discounted. */
export const Price: FC<PriceProps> = ({
  base,
  final,
  suffix = '',
  size = 'md',
  orientation = 'row',
  strikeTone = 'muted',
  finalTone = 'ink',
  align = 'start',
}) => {
  const discounted = final < base;
  const isFree = final <= 0;
  const s = sizeClasses[size];
  const finalColor = isFree || finalTone === 'brand' ? 'text-brand' : 'text-ink';

  const endAlign = align === 'end';
  const layout =
    orientation === 'row'
      ? `inline-flex items-baseline gap-2 ${endAlign ? 'justify-end' : ''}`
      : orientation === 'col-xl-row'
        ? `flex flex-col leading-tight ${endAlign ? 'items-end' : 'items-start'} xl:flex-row xl:items-baseline xl:gap-1.5 ${endAlign ? 'xl:justify-end' : ''}`
        : `flex flex-col leading-tight ${endAlign ? 'items-end' : 'items-start'}`;

  return (
    <span className={layout}>
      {discounted && (
        <span className={`${s.base} ${strikeToneClasses[strikeTone]} line-through`}>
          {formatPrice(base)}
          {suffix}
        </span>
      )}
      <span className={`${s.final} ${finalColor}`}>
        {isFree ? strings.summary.free : `${formatPrice(final)}${suffix}`}
      </span>
    </span>
  );
};
