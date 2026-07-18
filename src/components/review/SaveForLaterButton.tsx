import type { FC } from "react";
import { useToast } from "@/components/ui/Toast";
import { useBuilderStore, useIsSaved } from "@/store/useBuilderStore";
import { strings } from "@/i18n";

const CheckIcon: FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const SaveForLaterButton: FC = () => {
  const saveNow = useBuilderStore((s) => s.saveNow);
  const isSaved = useIsSaved();
  const { showToast } = useToast();

  return (
    <button
      type="button"
      onClick={() => {
        saveNow();
        showToast(strings.toasts.saved, "info");
      }}
      className={`inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 transition-colors ${
        isSaved ? "text-success" : "text-ink-muted hover:text-ink"
      }`}
    >
      {isSaved && <CheckIcon />}
      {isSaved ? strings.actions.saved : strings.actions.saveForLater}
    </button>
  );
};
