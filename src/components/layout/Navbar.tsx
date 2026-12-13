"use client";

import {
  ArrowUp,
  Award,
  Command as CommandIcon,
  GitBranch,
  Layers,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { dispatchCommandMenuToggle } from "@/components/interactive/CommandMenu";
import { Dock, DockIcon } from "@/components/ui/dock";
import { profileMetadata } from "@/data/portfolio";

const dockItems = [
  { label: "Top", href: "#hero", icon: ArrowUp, external: false },
  { label: "Projects", href: "#flagship", icon: Layers, external: false },
  {
    label: "Engineering Log",
    href: "#engineering-log",
    icon: Award,
    external: false,
  },
  {
    label: "GitHub",
    href: profileMetadata.links.github.href,
    icon: GitBranch,
    external: true,
  },
] as const;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 h-px origin-left bg-gradient-to-r from-sky-400/20 via-sky-400 to-indigo-400/40"
        style={prefersReducedMotion ? undefined : { scaleX }}
      />

      {/* Translucent glass top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0F1A]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a
            href="#hero"
            aria-label={`${profileMetadata.name} — Back to top`}
            className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-wider text-slate-100 transition-colors hover:text-sky-400"
          >
            <span
              className="inline-block size-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
              aria-hidden="true"
            />
            <span>PK</span>
          </a>

          <div className="flex items-center gap-6">
            <nav aria-label="Primary" className="hidden sm:block">
              <ul className="flex items-center gap-6 text-xs font-medium text-slate-400">
                <li>
                  <a
                    href="#flagship"
                    className="transition-colors hover:text-slate-100"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#engineering-log"
                    className="transition-colors hover:text-slate-100"
                  >
                    Engineering Log
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              onClick={dispatchCommandMenuToggle}
              aria-label="Open command menu"
              className="inline-flex h-8 items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-3 font-mono text-xs text-slate-300 backdrop-blur-md transition-colors hover:border-sky-400/40 hover:text-white"
            >
              <CommandIcon
                className="size-3.5 text-slate-400"
                aria-hidden="true"
              />
              <kbd className="text-[11px] leading-none text-slate-300">⌘K</kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Centered bottom floating Magic UI Dock (desktop) */}
      <nav
        aria-label="Quick dock navigation"
        className="pointer-events-none fixed right-0 bottom-5 left-0 z-40 hidden justify-center md:flex"
      >
        <Dock
          iconSize={36}
          iconMagnification={52}
          iconDistance={110}
          className="pointer-events-auto mt-0 h-13 border-white/10 bg-slate-900/75 px-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-xl"
        >
          {dockItems.map((item) => {
            const Icon = item.icon;
            return (
              <DockIcon key={item.label} className="group relative">
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className="flex size-full items-center justify-center rounded-full border border-white/10 bg-slate-800/60 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 rounded border border-white/10 bg-slate-900/95 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-slate-200 opacity-0 transition-opacity group-hover:opacity-100"
                >
                  {item.label}
                </span>
              </DockIcon>
            );
          })}
        </Dock>
      </nav>
    </>
  );
}
