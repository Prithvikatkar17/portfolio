"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export interface NumberOdometerProps {
  value: string | number;
  className?: string;
}

export function NumberOdometer({ value, className }: NumberOdometerProps) {
  const raw = String(value);
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const chars = React.useMemo(() => {
    let order = 0;
    return raw.split("").map((char, index) => {
      const isDigit = char >= "0" && char <= "9";
      const digitOrder = isDigit ? order++ : -1;
      return { char, index, isDigit, digitOrder };
    });
  }, [raw]);

  return (
    <span
      ref={wrapperRef}
      aria-label={raw}
      className={cn(
        "inline-flex items-baseline tabular-nums leading-none",
        className
      )}
    >
      {chars.map(({ char, index, isDigit, digitOrder }) => {
        if (!isDigit) {
          return (
            <span
              key={`sep-${index}`}
              aria-hidden="true"
              className="inline-block leading-none"
            >
              {char}
            </span>
          );
        }

        const digit = Number(char);
        const durationMs = 900 + Math.min(digitOrder, 3) * 100;
        const delayMs = digitOrder * 55;

        return (
          <span
            key={`digit-${index}`}
            aria-hidden="true"
            className="inline-flex h-[1em] overflow-hidden leading-none"
          >
            <span
              className="flex flex-col will-change-transform motion-reduce:transition-none"
              style={{
                transform: visible
                  ? `translateY(-${digit * 10}%)`
                  : "translateY(0%)",
                transitionProperty: "transform",
                transitionDuration: `${durationMs}ms`,
                transitionDelay: `${delayMs}ms`,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className="flex h-[1em] items-center justify-center leading-none"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
