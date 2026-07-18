import type { FC, ReactNode } from "react";

/** Small uppercase section label (STEP 1 OF 4 / REVIEW / CAMERAS …). */
export const Eyebrow: FC<{ children: ReactNode }> = ({ children }) => (
  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-subtle">
    {children}
  </span>
);
