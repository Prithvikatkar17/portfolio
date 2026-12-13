"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InteractiveGridCanvasProps {
  className?: string;
  spacing?: number;
  maxConnectDistance?: number;
}

export function InteractiveGridCanvas({
  className,
  spacing = 36,
  maxConnectDistance = 128,
}: InteractiveGridCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;

    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * spacing;
          const y = offsetY + row * spacing;

          let alpha = 0.14;
          let radius = 1;

          if (!prefersReducedMotion && pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);

            if (dist < maxConnectDistance) {
              const factor = 1 - dist / maxConnectDistance;
              alpha = 0.14 + factor * 0.42;
              radius = 1 + factor * 1.1;

              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(161, 161, 170, ${factor * 0.18})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 212, 216, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (!isVisible || prefersReducedMotion) return;
      drawFrame();
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const startOrRenderStatic = () => {
      window.cancelAnimationFrame(animationFrameId);
      if (prefersReducedMotion) {
        drawFrame();
      } else if (isVisible) {
        loop();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      startOrRenderStatic();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        startOrRenderStatic();
      },
      { threshold: 0.05 }
    );

    resize();
    startOrRenderStatic();

    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    mediaQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      mediaQuery.removeEventListener("change", onMotionChange);
    };
  }, [spacing, maxConnectDistance]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full mask-[radial-gradient(ellipse_at_center,black_45%,transparent_88%)]",
        className
      )}
    />
  );
}
