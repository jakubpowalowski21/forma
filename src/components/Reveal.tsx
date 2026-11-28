"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const classes = [className, inView && "reveal-in-view"].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes || undefined}>
      {children}
    </div>
  );
}
