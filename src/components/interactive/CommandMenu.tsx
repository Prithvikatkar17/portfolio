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
      >
        <Command className="bg-popover text-popover-foreground">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No matching commands found.</CommandEmpty>
            <CommandGroup heading="Navigation">
              <CommandItem onSelect={() => navigateToSection("hero")}>
                <Terminal className="size-4" />
                <span>Hero / Overview</span>
                <CommandShortcut>#hero</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => navigateToSection("flagship")}>
                <Layers className="size-4" />
                <span>Flagship Projects</span>
                <CommandShortcut>#flagship</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => navigateToSection("project-rag-cache-gateway")}
              >
                <FolderGit2 className="size-4" />
                <span>Systems (RAG Cache Gateway &amp; Attendly)</span>
                <CommandShortcut>#03-04</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => navigateToSection("engineering-log")}>
                <Code2 className="size-4" />
                <span>Proof-of-Work Ledger</span>
                <CommandShortcut>#ledger</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Open Architecture Drawer">
              <CommandItem
                onSelect={() => openDrawerForProject("flagship-drishti")}
              >
                <Cpu className="size-4" />
                <span>DRISHTI (दृष्टि) — Architecture Drawer</span>
                <CommandShortcut>Open</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => openDrawerForProject("flagship-orbit")}
              >
                <Layers className="size-4" />
                <span>ORBIT — Architecture Drawer</span>
                <CommandShortcut>Open</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  openDrawerForProject("project-rag-cache-gateway")
                }
              >
                <FolderGit2 className="size-4" />
                <span>RAG Cache Gateway — Architecture Drawer</span>
                <CommandShortcut>Open</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => openDrawerForProject("project-attendly")}
              >
                <FolderGit2 className="size-4" />
                <span>Attendly — Architecture Drawer</span>
                <CommandShortcut>Open</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Quick Actions">
              <CommandItem
                onSelect={() =>
                  void copyValue("email", "Email address", profileMetadata.email)
                }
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
                  void copyValue(
                    "GitHub URL",
                    "GitHub URL",
                    profileMetadata.links.github.href
                  )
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
                onSelect={() =>
                  openExternal(
                    "https://github.com/Prithvikatkar17/java-dsa-journey"
                  )
                }
              >
                <Code2 className="size-4" />
                <span>Open Java DSA Repo</span>
                <CommandShortcut>DSA</CommandShortcut>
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
