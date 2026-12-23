"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { dispatchCommandMenuToggle } from "@/components/interactive/CommandMenu";
import { profileMetadata } from "@/data/portfolio";

// Swap this to "/portrait.jpg" after placing your own photo in /public
const HERO_PORTRAIT_URL =
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1800&q=85";

const HEADLINE_LINES = ["PRITHVIRAJ", "KATKAR"] as const;
const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0E0E0E]"
    >
      {/* Full-bleed moody portrait background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_PORTRAIT_URL}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top grayscale contrast-115 brightness-[0.62]"
      />

      {/* Top subtle vignette for overlay navbar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0E0E0E]/75 via-[#0E0E0E]/30 to-transparent"
      />

      {/* Bottom editorial fade into #0E0E0E canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/65 to-transparent"
      />

      {/* Subtle film-grain print-editorial overlay */}
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 opacity-[0.04]"
      />

      {/* Lower-third editorial typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-10 sm:px-10 md:px-14 md:pb-14">
        <h1 className="font-display text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.04em] text-[#F4F2EE] uppercase">
          {HEADLINE_LINES.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              {prefersReducedMotion ? (
                <span className="block">{line}</span>
              ) : (
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.78,
                    delay: index * 0.09,
                    ease: EDITORIAL_EASE,
                  }}
                  className="block will-change-transform"
                >
                  {line}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        {/* Bottom metadata strip & minimal action buttons */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#262624] pt-6 lg:flex-row lg:items-end">
          <p className="max-w-xl font-mono text-[11px] leading-relaxed tracking-[0.08em] text-[#9A9893] uppercase sm:text-xs">
            COMPUTER ENGINEERING · PVGCOETM PUNE — AI SYSTEMS, LOCAL-FIRST APPS
            &amp; DEV TOOLS
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#flagship"
              className="inline-flex h-10 items-center gap-2 bg-[#F4F2EE] px-4 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0E0E0E] uppercase transition-opacity hover:opacity-85"
            >
              <span>View Selected Work</span>
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={dispatchCommandMenuToggle}
              className="inline-flex h-10 items-center gap-2 border border-[#262624] bg-[#151514]/90 px-4 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
            >
              <span>Command</span>
              <kbd className="border border-[#262624] bg-[#0E0E0E] px-1.5 py-0.5 text-[10px] leading-none text-[#9A9893]">
                ⌘K
              </kbd>
            </button>

            <a
              href={profileMetadata.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 border border-[#262624] bg-transparent px-4 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945] hover:bg-[#151514]/70"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5 text-[#9A9893]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
