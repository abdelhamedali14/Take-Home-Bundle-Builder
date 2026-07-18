import type { FC } from "react";
import { format, strings } from "@/i18n";

interface NextStepButtonProps {
  nextStepTitle: string;
  onClick: () => void;
}

export const NextStepButton: FC<NextStepButtonProps> = ({
  nextStepTitle,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-button-outline border border-brand bg-transparent px-6 py-2 text-[17px] font-semibold text-brand transition-colors hover:bg-brand-soft"
  >
    {format(strings.builder.next, { title: nextStepTitle })}
  </button>
);
