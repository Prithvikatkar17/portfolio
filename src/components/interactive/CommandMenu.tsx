"use client";

import * as React from "react";
import {
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";
import { toast } from "sonner";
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
export const OPEN_PROJECT_DRAWER_EVENT = "open-project-drawer";

export function dispatchCommandMenuToggle() {
  window.dispatchEvent(new CustomEvent(COMMAND_MENU_TOGGLE_EVENT));
}

export function dispatchOpenProjectDrawer(projectId: string) {
  window.dispatchEvent(
    new CustomEvent<string>(OPEN_PROJECT_DRAWER_EVENT, { detail: projectId })
  );
}

const ITEM_CLASS =
  "rounded-none border-l-2 border-transparent px-3 py-2.5 text-[#9A9893] data-[selected=true]:border-[#D97757] data-[selected=true]:bg-[#1B1B19] data-[selected=true]:text-[#F4F2EE]";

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

  const openDrawerForProject = (projectId: string) => {
    setOpen(false);
    dispatchOpenProjectDrawer(projectId);
    window.setTimeout(() => {
      const element = document.getElementById(projectId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyValue = async (key: string, label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast.success(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      toast.error("Clipboard unavailable in this browser context");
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
        description="Jump to sections, open any project architecture drawer, or copy profile links."
        className="rounded-none! border border-[#262624] bg-[#151514] text-[#F4F2EE] shadow-2xl"
      >
        <Command className="rounded-none! bg-[#151514] p-0 text-[#F4F2EE]">
          <CommandInput
            placeholder="Type a command or search..."
            className="font-mono text-xs text-[#F4F2EE] placeholder:text-[#9A9893]"
          />
          <CommandList className="max-h-80 border-t border-[#262624]">
            <CommandEmpty className="py-8 font-mono text-xs tracking-[0.06em] text-[#9A9893] uppercase">
              No matching commands found.
            </CommandEmpty>
            <CommandGroup
              heading="Navigation"
              className="px-0 py-2 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:tracking-[0.08em] **:[[cmdk-group-heading]]:text-[#9A9893] **:[[cmdk-group-heading]]:uppercase"
            >
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => navigateToSection("hero")}
              >
                <Terminal className="size-4" />
                <span>Hero / Overview</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  #hero
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => navigateToSection("flagship")}
              >
                <Layers className="size-4" />
                <span>Flagship Projects</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  #flagship
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => navigateToSection("systems")}
              >
                <FolderGit2 className="size-4" />
                <span>Systems Index (RAG Cache Gateway &amp; Attendly)</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  #systems
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => navigateToSection("engineering-log")}
              >
                <Code2 className="size-4" />
                <span>Proof-of-Work Ledger</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  #ledger
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator className="bg-[#262624]" />
            <CommandGroup
              heading="Open Architecture Drawer"
              className="px-0 py-2 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:tracking-[0.08em] **:[[cmdk-group-heading]]:text-[#9A9893] **:[[cmdk-group-heading]]:uppercase"
            >
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openDrawerForProject("flagship-drishti")}
              >
                <Cpu className="size-4" />
                <span>DRISHTI (दृष्टि) — Architecture Drawer</span>
                <CommandShortcut className="font-mono text-[10px] text-[#D97757]">
                  OPEN
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openDrawerForProject("flagship-orbit")}
              >
                <Layers className="size-4" />
                <span>ORBIT — Architecture Drawer</span>
                <CommandShortcut className="font-mono text-[10px] text-[#D97757]">
                  OPEN
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() =>
                  openDrawerForProject("project-rag-cache-gateway")
                }
              >
                <FolderGit2 className="size-4" />
                <span>RAG Cache Gateway — Specs Dossier</span>
                <CommandShortcut className="font-mono text-[10px] text-[#D97757]">
                  OPEN
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openDrawerForProject("project-attendly")}
              >
                <FolderGit2 className="size-4" />
                <span>Attendly — Specs Dossier</span>
                <CommandShortcut className="font-mono text-[10px] text-[#D97757]">
                  OPEN
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator className="bg-[#262624]" />
            <CommandGroup
              heading="Quick Actions"
              className="px-0 py-2 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:tracking-[0.08em] **:[[cmdk-group-heading]]:text-[#9A9893] **:[[cmdk-group-heading]]:uppercase"
            >
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() =>
                  void copyValue("email", "Email address", profileMetadata.email)
                }
              >
                {copiedKey === "email" ? (
                  <Check className="size-4 text-[#D97757]" />
                ) : (
                  <Mail className="size-4" />
                )}
                <span>
                  {copiedKey === "email"
                    ? "Copied Email Address"
                    : `Copy Email (${profileMetadata.email})`}
                </span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  COPY
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() =>
                  void copyValue(
                    "GitHub URL",
                    "GitHub URL",
                    profileMetadata.links.github.href
                  )
                }
              >
                {copiedKey === "GitHub URL" ? (
                  <Check className="size-4 text-[#D97757]" />
                ) : (
                  <Copy className="size-4" />
                )}
                <span>
                  {copiedKey === "GitHub URL"
                    ? "Copied GitHub URL"
                    : "Copy GitHub URL"}
                </span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  COPY
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator className="bg-[#262624]" />
            <CommandGroup
              heading="Links"
              className="px-0 py-2 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:tracking-[0.08em] **:[[cmdk-group-heading]]:text-[#9A9893] **:[[cmdk-group-heading]]:uppercase"
            >
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openExternal(profileMetadata.links.github.href)}
              >
                <GitBranch className="size-4" />
                <span>Open GitHub</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  {profileMetadata.links.github.handle}
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() =>
                  openExternal(
                    "https://github.com/Prithvikatkar17/java-dsa-journey"
                  )
                }
              >
                <Code2 className="size-4" />
                <span>Open Java DSA Repo</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  DSA
                </CommandShortcut>
              </CommandItem>
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openExternal(profileMetadata.links.linkedin.href)}
              >
                <ExternalLink className="size-4" />
                <span>Open LinkedIn</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  {profileMetadata.links.linkedin.handle}
                </CommandShortcut>
              </CommandItem>
              {profileMetadata.links.leetcode ? (
                <CommandItem
                  className={ITEM_CLASS}
                  onSelect={() =>
                    openExternal(profileMetadata.links.leetcode!.href)
                  }
                >
                  <Code2 className="size-4" />
                  <span>Open LeetCode</span>
                  <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                    {profileMetadata.links.leetcode.handle}
                  </CommandShortcut>
                </CommandItem>
              ) : null}
              <CommandItem
                className={ITEM_CLASS}
                onSelect={() => openExternal(profileMetadata.resumePath)}
              >
                <FileText className="size-4" />
                <span>View Resume</span>
                <CommandShortcut className="font-mono text-[10px] text-[#9A9893]">
                  PDF
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
