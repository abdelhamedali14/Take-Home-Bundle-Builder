import type { FC } from "react";

export const PageLoader: FC = () => (
  <div
    role="status"
    aria-live="polite"
    aria-busy="true"
    className="fixed inset-0 z-50 flex items-center justify-center bg-surface-sunken"
  >
    <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-line-brand border-t-brand" />
  </div>
);
