"use client";

import { Command as CommandIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dispatchCommandMenuToggle } from "@/components/interactive/CommandMenu";
import { profileMetadata } from "@/data/portfolio";

const navItems = [
  { label: "Flagship", href: "#flagship" },
  { label: "Projects", href: "#projects" },
  { label: "Log", href: "#engineering-log" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="inline-flex min-h-6 items-center gap-2 font-mono text-xs tracking-tight text-foreground transition-colors hover:text-muted-foreground"
        >
          <span className="inline-block size-2 rounded-full bg-foreground" aria-hidden="true" />
          <span>{profileMetadata.name}</span>
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Primary" className="hidden sm:block">
            <ul className="flex items-center gap-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-6 items-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={dispatchCommandMenuToggle}
            aria-label="Open command menu"
            className="h-8 gap-2 border-border bg-card px-2.5 font-mono text-xs text-muted-foreground hover:border-foreground/30 hover:text-foreground"
          >
            <CommandIcon className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] leading-none text-muted-foreground">
              ⌘K
            </kbd>
          </Button>
        </div>
      </div>
    </header>
  );
}
