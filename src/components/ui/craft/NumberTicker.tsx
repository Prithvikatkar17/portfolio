"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface NumberTickerProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function NumberTicker({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 1.1,
  className,
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const factor = 10 ** decimals;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) =>
        setDisplayValue(Math.round(latest * factor) / factor),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value, decimals, duration]);

  const rawValue = prefersReducedMotion
    ? value
    : isInView
      ? displayValue
      : 0;

  const formatted =
    decimals > 0 ? rawValue.toFixed(decimals) : String(Math.round(rawValue));

  return (
    <span ref={ref} className={cn("font-mono tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
