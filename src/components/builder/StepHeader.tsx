import type { FC } from "react";
import type { Step } from "@/types/product";
import { resolveIcon } from "@/data/assets";
import { useStepSelectedCount } from "@/store/selectors";
import { format, strings } from "@/i18n";

interface StepHeaderProps {
  step: Step;
  open: boolean;
  onToggle: () => void;
  totalSteps: number;
}

const Triangle: FC<{ open: boolean }> = ({ open }) => (
  <svg
    width="10"
    height="7"
    viewBox="0 0 10 7"
    fill="currentColor"
    className={`text-brand transition-transform ${open ? "" : "rotate-180"}`}
    aria-hidden="true"
  >
    <path d="M5 0.5 9.5 6.5H0.5L5 0.5Z" />
  </svg>
);

export const StepHeader: FC<StepHeaderProps> = ({
  step,
  open,
  onToggle,
  totalSteps,
}) => {
  const selected = useStepSelectedCount(step.id);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full items-center gap-3 rounded-card px-4 py-4 text-left sm:px-5"
    >
      <img
        src={resolveIcon(step.icon)}
        alt=""
        className="h-[30px] w-[30px] shrink-0"
      />

      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-wide text-ink-subtle">
          {format(strings.builder.stepLabel, {
            index: step.index,
            total: totalSteps,
          })}
        </span>
        <span className="block truncate text-base font-semibold text-ink sm:text-lg">
          {step.title}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2 text-brand">
        {(open || selected > 0) && (
          <span className="text-sm font-semibold">
            {format(strings.builder.selected, { count: selected })}
          </span>
        )}
        <Triangle open={open} />
      </span>
    </button>
  );
};
