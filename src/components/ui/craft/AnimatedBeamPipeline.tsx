"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface AnimatedBeamConnectorProps {
  className?: string;
  vertical?: boolean;
  delay?: number;
  tone?: "cyan" | "indigo" | "zinc";
}

const TONE_STOPS: Record<
  NonNullable<AnimatedBeamConnectorProps["tone"]>,
  string
> = {
  cyan: "rgba(34, 211, 238, 0.9)",
  indigo: "rgba(129, 140, 248, 0.9)",
  zinc: "rgba(244, 244, 245, 0.9)",
};

export function AnimatedBeamConnector({
  className,
  vertical = false,
  delay = 0,
  tone = "cyan",
}: AnimatedBeamConnectorProps) {
  const prefersReducedMotion = useReducedMotion();
  const gradientId = React.useId();
  const pulseColor = TONE_STOPS[tone];

  if (vertical) {
    return (
      <div
        aria-hidden="true"
        className={cn("flex items-center justify-center py-0.5", className)}
      >
        <svg
          width="14"
          height="24"
          viewBox="0 0 14 24"
          fill="none"
          className="overflow-visible"
        >
          <path
            d="M7 0V24"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.25"
          />
          {!prefersReducedMotion ? (
            <motion.path
              d="M7 0V24"
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="10 26"
              initial={{ strokeDashoffset: 36 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{
                duration: 1.7,
                delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ) : null}
          <defs>
            <linearGradient
              id={gradientId}
              x1="7"
              y1="0"
              x2="7"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(34,211,238,0)" />
              <stop offset="50%" stopColor={pulseColor} />
              <stop offset="100%" stopColor="rgba(34,211,238,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn("flex shrink-0 items-center justify-center", className)}
    >
      <svg
        width="24"
        height="14"
        viewBox="0 0 24 14"
        fill="none"
        className="overflow-visible"
      >
        <path
          d="M0 7H24"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.25"
        />
        {!prefersReducedMotion ? (
          <motion.path
            d="M0 7H24"
            stroke={`url(#${gradientId})`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 26"
            initial={{ strokeDashoffset: 36 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 1.7,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ) : null}
        <circle cx="21" cy="7" r="1.5" fill={pulseColor} fillOpacity="0.65" />
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="7"
            x2="24"
            y2="7"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="rgba(34,211,238,0)" />
            <stop offset="50%" stopColor={pulseColor} />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
