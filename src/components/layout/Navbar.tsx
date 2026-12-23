"use client";

import * as React from "react";
import { ArrowUpRight, Command as CommandIcon, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dispatchCommandMenuToggle } from "@/components/interactive/CommandMenu";
import { TextScramble } from "@/components/ui/craft/TextScramble";
import { profileMetadata } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const INLINE_NAV_ITEMS = [
  { label: "WORK", href: "#flagship", external: false },
  { label: "SYSTEMS", href: "#project-rag-cache-gateway", external: false },
  { label: "LEDGER", href: "#engineering-log", external: false },
  { label: "GITHUB", href: profileMetadata.links.github.href, external: true },
] as const;

const DRAWER_NAV_ITEMS = [
  { index: "01", label: "HERO", href: "#hero" },
  { index: "02", label: "FLAGSHIP", href: "#flagship" },
  { index: "03", label: "SYSTEMS", href: "#project-rag-cache-gateway" },
  { index: "04", label: "PROOF LEDGER", href: "#engineering-log" },
] as const;

const IST_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [istTime, setIstTime] = React.useState<string>("--:--");

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const updateClock = () => {
      setIstTime(IST_FORMATTER.format(new Date()));
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const handleDrawerLinkClick = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-[#262624] bg-[#0E0E0E]/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-2 items-center px-6 sm:px-10 md:grid-cols-3 md:px-14">
          {/* Left: Monospace identity mark */}
          <div className="flex items-center">
            <a
              href="#hero"
              aria-label={`${profileMetadata.name} — Back to top`}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[#F4F2EE] uppercase transition-opacity hover:opacity-75 sm:text-xs"
            >
              <span>PK / 26</span>
            </a>
          </div>

          {/* Center (Desktop): Live Pune IST Clock */}
          <div className="hidden items-center justify-center md:flex">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase tabular-nums">
              <span className="relative flex size-1.5" aria-hidden="true">
                {!prefersReducedMotion ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D97757] opacity-60" />
                ) : null}
                <span className="relative inline-flex size-1.5 rounded-full bg-[#D97757]" />
              </span>
              <span>PUNE, IN · {istTime} IST</span>
            </div>
          </div>

          {/* Right: Inline TextScramble links + Cmd+K + MENU trigger */}
          <div className="flex items-center justify-end gap-4 lg:gap-6">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-5">
                {INLINE_NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase transition-colors hover:text-[#F4F2EE]"
                    >
                      <TextScramble text={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={dispatchCommandMenuToggle}
              aria-label="Open command menu"
              className="inline-flex h-7 items-center gap-1.5 border border-[#262624] bg-[#151514]/80 px-2.5 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
            >
              <CommandIcon
                className="size-3 text-[#9A9893]"
                aria-hidden="true"
              />
              <kbd className="leading-none">K</kbd>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="fullscreen-nav-drawer"
              className="inline-flex h-7 items-center border border-[#262624] bg-[#151514]/80 px-3 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
            >
              <TextScramble text="MENU" />
            </button>
          </div>
        </div>
      </header>

      {/* Details.so-style Fullscreen Morphing Drawer */}
      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            id="fullscreen-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0 100% 0)" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0 0% 0)" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ duration: 0.45, ease: DRAWER_EASE }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0E0E0E] text-[#F4F2EE]"
          >
            {/* Drawer Header */}
            <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between border-b border-[#262624] px-6 sm:px-10 md:px-14">
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
                INDEX · {profileMetadata.name.toUpperCase()}
              </span>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-8 items-center gap-1.5 border border-[#262624] bg-[#151514] px-3 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
              >
                <span>CLOSE</span>
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Oversized Display Navigation Links */}
            <nav
              aria-label="Fullscreen navigation"
              className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 sm:px-10 md:px-14"
            >
              <ul className="divide-y divide-[#262624] border-y border-[#262624]">
                {DRAWER_NAV_ITEMS.map((item, idx) => (
                  <li key={item.href}>
                    <motion.a
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleDrawerLinkClick(item.href);
                      }}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 20 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.05,
                        ease: DRAWER_EASE,
                      }}
                      className="group flex items-baseline justify-between py-5 transition-colors hover:text-[#D97757] sm:py-7"
                    >
                      <span className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none font-bold tracking-[-0.04em] uppercase">
                        <span className="mr-4 font-mono text-sm font-normal tracking-[0.08em] text-[#9A9893] align-middle sm:mr-6 sm:text-base">
                          {item.index} /
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className="size-6 shrink-0 text-[#9A9893] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F4F2EE] sm:size-8"
                        aria-hidden="true"
                      />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer Links */}
            <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 border-t border-[#262624] px-6 py-6 sm:flex-row sm:items-center sm:px-10 md:px-14">
              <div className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase tabular-nums">
                PUNE, IN · {istTime} IST
              </div>

              <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.08em] uppercase">
                <a
                  href={profileMetadata.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F4F2EE] transition-colors hover:text-[#D97757]"
                >
                  GitHub
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Prithvikatkar17/java-dsa-journey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F4F2EE] transition-colors hover:text-[#D97757]"
                >
                  Java DSA Repo
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
                {profileMetadata.links.leetcode ? (
                  <a
                    href={profileMetadata.links.leetcode.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F4F2EE] transition-colors hover:text-[#D97757]"
                  >
                    LeetCode ({profileMetadata.links.leetcode.handle})
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
