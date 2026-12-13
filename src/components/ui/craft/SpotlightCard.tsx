"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(56, 189, 248, 0.085)",
  onMouseMove,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (node) {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      node.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.12)",
        ...style,
      }}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/45 backdrop-blur-xl transition-colors duration-300 hover:border-sky-400/25",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{
          background: `radial-gradient(460px circle at var(--mouse-x, -200px) var(--mouse-y, -200px), ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
