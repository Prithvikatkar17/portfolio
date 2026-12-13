"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const ringRef = React.useRef<HTMLDivElement>(null);
  const [label, setLabel] = React.useState<string | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    let rafId = 0;
    let active = false;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      if (active) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!active) {
        active = true;
        current.x = event.clientX;
        current.y = event.clientY;
        setVisible(true);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerOver = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const nextLabel = el?.dataset.cursor?.trim() || null;
      setLabel(nextLabel);
    };

    const onPointerLeave = () => {
      active = false;
      setVisible(false);
      setLabel(null);
      window.cancelAnimationFrame(rafId);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onPointerLeave();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseover", onPointerOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseover", onPointerOver);
      document.documentElement.removeEventListener(
        "mouseleave",
        onPointerLeave
      );
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  const hasLabel = Boolean(label);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 hidden items-center justify-center rounded-full border transition-[width,height,opacity,background-color,border-color] duration-150 md:flex",
        visible ? "opacity-100" : "opacity-0",
        hasLabel
          ? "h-7 w-auto min-w-16 border-sky-400/60 bg-black/85 px-2.5 backdrop-blur-md"
          : "size-6 border-white/30 bg-transparent"
      )}
    >
      {hasLabel ? (
        <span className="font-mono text-[9px] font-medium uppercase tracking-widest text-sky-300">
          {label}
        </span>
      ) : null}
    </div>
  );
}
