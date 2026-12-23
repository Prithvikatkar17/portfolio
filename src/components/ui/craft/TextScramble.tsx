"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";

export interface TextScrambleProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function TextScramble({
  text,
  className,
  durationMs = 260,
}: TextScrambleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = React.useState(text);
  const frameRef = React.useRef<number | null>(null);

  const stop = React.useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => stop();
  }, [stop]);

  const handleMouseEnter = () => {
    if (prefersReducedMotion) return;
    stop();

    const start = performance.now();
    const upper = text.toUpperCase();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const lockedCount = Math.floor(progress * upper.length);

      let next = "";
      for (let i = 0; i < upper.length; i++) {
        const ch = upper[i];
        if (ch === " " || i < lockedCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplay(next);

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        frameRef.current = null;
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleMouseLeave = () => {
    stop();
    setDisplay(text);
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {prefersReducedMotion ? text : display}
    </span>
  );
}
