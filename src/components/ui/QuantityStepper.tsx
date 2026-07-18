import type { FC } from "react";
import { format, strings } from "@/i18n";

interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label: string;
}

export const QuantityStepper: FC<QuantityStepperProps> = ({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  max = 99,
  size = "md",
  label,
}) => {
  const atMin = value <= min;
  const atMax = value >= max;

  const cell = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const glyph = size === "sm" ? 14 : 16;
  const valueWidth = size === "sm" ? "w-6" : "w-7";
  const cellBase =
    "grid shrink-0 place-items-center rounded-button border border-line bg-surface text-ink-muted transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:border-line disabled:text-ink-subtle/40 disabled:hover:text-ink-subtle/40";

  return (
    <div
      className="inline-flex items-center gap-1.5"
      role="group"
      aria-label={format(strings.a11y.quantityGroup, { label })}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={atMin}
        aria-label={format(strings.a11y.decrease, { label })}
        className={`${cell} ${cellBase}`}
      >
        <MinusIcon size={glyph} />
      </button>
      <span
        className={`${valueWidth} select-none text-center text-sm font-semibold tabular-nums text-ink`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={atMax}
        aria-label={format(strings.a11y.increase, { label })}
        className={`${cell} ${cellBase}`}
      >
        <PlusIcon size={glyph} />
      </button>
    </div>
  );
};

const MinusIcon: FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.5 8h9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const PlusIcon: FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 3.5v9M3.5 8h9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
