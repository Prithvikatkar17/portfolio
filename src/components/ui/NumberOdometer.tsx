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
  const containerRef = React.useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => {
        setReducedMotion(true);
        setRevealed(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const revealIfVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      if (revealIfVisible()) return;

      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setRevealed(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.05 }
      );

      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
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
      ref={containerRef}
      aria-label={raw}
      className={cn("inline-flex items-baseline tabular-nums", className)}
    >
      {chars.map(({ char, index, isDigit, digitOrder }) => {
        if (!isDigit) {
          return (
            <span
              key={`sep-${index}`}
              aria-hidden="true"
              style={{ lineHeight: "1em" }}
            >
              {char}
            </span>
          );
        }

        const digit = Number(char);

        return (
          <span
            key={`digit-${index}`}
            aria-hidden="true"
            style={{
              display: "inline-block",
              height: "1em",
              lineHeight: "1em",
              overflow: "hidden",
              verticalAlign: "baseline",
            }}
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                transform: `translateY(-${revealed ? digit * 10 : 0}%)`,
                transition: reducedMotion
                  ? "none"
                  : `transform ${950 + digitOrder * 110}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                willChange: "transform",
              }}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  style={{
                    display: "block",
                    height: "1em",
                    lineHeight: "1em",
                  }}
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
