"use client";

import * as React from "react";
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { profileMetadata } from "@/data/portfolio";

export const COMMAND_MENU_TOGGLE_EVENT = "toggle-command-menu";

export function dispatchCommandMenuToggle() {
  window.dispatchEvent(new CustomEvent(COMMAND_MENU_TOGGLE_EVENT));
}

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.key === "k" || event.key === "K") &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const onToggle = () => setOpen((prev) => !prev);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_MENU_TOGGLE_EVENT, onToggle);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_MENU_TOGGLE_EVENT, onToggle);
    };
  }, []);

  const navigateToSection = (sectionId: string) => {
    setOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in non-secure or restricted context
    }
  };

  return (
    <>
      <div className="sr-only" aria-live="polite">
        {copiedKey ? `Copied ${copiedKey} to clipboard.` : ""}
      </div>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Command Palette"
        description="Jump to sections, open links, or copy contact details."
      >
        <Command className="bg-popover text-popover-foreground">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No matching commands found.</CommandEmpty>
            <CommandGroup heading="Navigation">
              <CommandItem onSelect={() => navigateToSection("hero")}>
                <Terminal className="size-4" />
                <span>Overview</span>
                <CommandShortcut>#hero</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => navigateToSection("flagship")}>
                <Layers className="size-4" />
                <span>Flagship Case Studies</span>
                <CommandShortcut>#flagship</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => navigateToSection("projects")}>
                <FolderGit2 className="size-4" />
                <span>Projects Index</span>
                <CommandShortcut>#projects</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => navigateToSection("engineering-log")}>
                <Code2 className="size-4" />
                <span>Engineering Log</span>
                <CommandShortcut>#log</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Quick Actions">
              <CommandItem
                onSelect={() => void copyValue("email", profileMetadata.email)}
              >
                {copiedKey === "email" ? (
                  <Check className="size-4" />
                ) : (
                  <Mail className="size-4" />
                )}
                <span>
                  {copiedKey === "email"
                    ? "Copied Email Address"
                    : `Copy Email (${profileMetadata.email})`}
                </span>
                <CommandShortcut>Copy</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  void copyValue("GitHub URL", profileMetadata.links.github.href)
                }
              >
                {copiedKey === "GitHub URL" ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
                <span>
                  {copiedKey === "GitHub URL"
                    ? "Copied GitHub URL"
                    : "Copy GitHub URL"}
                </span>
                <CommandShortcut>Copy</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Links">
              <CommandItem
                onSelect={() => openExternal(profileMetadata.links.github.href)}
              >
                <GitBranch className="size-4" />
                <span>Open GitHub</span>
                <CommandShortcut>
                  {profileMetadata.links.github.handle}
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => openExternal(profileMetadata.links.linkedin.href)}
              >
                <ExternalLink className="size-4" />
                <span>Open LinkedIn</span>
                <CommandShortcut>
                  {profileMetadata.links.linkedin.handle}
                </CommandShortcut>
              </CommandItem>
              {profileMetadata.links.leetcode ? (
                <CommandItem
                  onSelect={() =>
                    openExternal(profileMetadata.links.leetcode!.href)
                  }
                >
                  <Code2 className="size-4" />
                  <span>Open LeetCode</span>
                  <CommandShortcut>
                    {profileMetadata.links.leetcode.handle}
                  </CommandShortcut>
                </CommandItem>
              ) : null}
              <CommandItem onSelect={() => openExternal(profileMetadata.resumePath)}>
                <FileText className="size-4" />
                <span>View Resume</span>
                <CommandShortcut>PDF</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
