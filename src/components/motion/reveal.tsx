import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Accepted for API compatibility; CSS scroll-driven reveal does not stagger in JS. */
  delay?: number;
};

export function Reveal({ children, className }: RevealProps) {
  return (
    <div className={className} data-reveal="">
      {children}
    </div>
  );
}
