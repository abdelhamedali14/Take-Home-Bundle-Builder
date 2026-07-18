import type { FC } from "react";

interface SwatchProps {
  hex: string;
  size?: "sm" | "md";
}

/** Colour dot for a product variant — shared by the chip selector and review rows. */
export const Swatch: FC<SwatchProps> = ({ hex, size = "md" }) => (
  <span
    className={`${size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} shrink-0 rounded-full border border-black/10`}
    style={{ backgroundColor: hex }}
    aria-hidden="true"
  />
);
