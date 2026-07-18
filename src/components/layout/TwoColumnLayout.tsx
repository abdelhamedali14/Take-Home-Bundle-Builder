import type { FC, ReactNode } from "react";

interface TwoColumnLayoutProps {
  left: ReactNode;
  right: ReactNode;
}

/**
 * Three responsive views
 */
export const TwoColumnLayout: FC<TwoColumnLayoutProps> = ({ left, right }) => (
  <div className=" mx-auto grid !w-full max-w-shell grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_399px] lg:gap-[29px] lg:py-10 xl:max-w-[1213px] xl:grid-cols-1">
    <div className="min-w-0">{left}</div>
    <div className="min-w-0">{right}</div>
  </div>
);
