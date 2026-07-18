import type { FC } from "react";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "discount" | "neutral" | "success";
}

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  discount: "bg-discount text-white",
  neutral: "bg-surface-sunken text-ink-muted",
  success: "bg-success/10 text-success",
};

export const Badge: FC<BadgeProps> = ({ children, tone = "discount" }) => (
  <span
    className={`inline-flex items-center rounded-pill px-2.5 py-1 text-xs font-semibold leading-none ${toneClasses[tone]}`}
  >
    {children}
  </span>
);
