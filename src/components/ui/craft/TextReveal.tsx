"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  wordClassName?: string;
  delay?: number;
}

export function TextReveal({
  text,
  as = "p",
  className,
  wordClassName,
  delay = 0,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = React.useMemo(() => text.split(" "), [text]);

  const Component = as;

  if (prefersReducedMotion) {
    return (
      <Component className={cn(className, wordClassName)}>{text}</Component>
    );
  }

  return (
    <Component className={cn("flex flex-wrap gap-x-[0.26em]", className)}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.45,
            delay: delay + index * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={cn(
            "inline-block will-change-[transform,filter,opacity]",
            wordClassName
          )}
        >
          {word}
        </motion.span>
      ))}
    </Component>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";

export interface ScrambleEyebrowProps {
  text: string;
  className?: string;
}

export function ScrambleEyebrow({ text, className }: ScrambleEyebrowProps) {
  const prefersReducedMotion = useReducedMotion();
  const [output, setOutput] = React.useState(text);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(12, text.length);
    const interval = window.setInterval(() => {
      frame += 1;
      const revealedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "•") return char;
          if (idx < revealedCount) return char;
          return SCRAMBLE_CHARS[(frame + idx * 7) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setOutput(next);

      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setOutput(text);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [text, prefersReducedMotion]);

  return (
    <span className={cn("font-mono", className)} aria-label={text}>
      {output}
    </span>
  );
}
