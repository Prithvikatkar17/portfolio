"use client";

import * as React from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { projectItems } from "@/data/portfolio";
import type { ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: readonly FilterOption[] = [
  "All",
  "AI & Retrieval",
  "Systems & Full-Stack",
  "ML & Computer Vision",
];

export function ProjectsIndexSection() {
  const [activeCategory, setActiveCategory] =
    React.useState<FilterOption>("All");

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") {
      return projectItems;
    }
    return projectItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="scroll-mt-20 py-12">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h2 className="text-lg font-medium tracking-tight text-foreground">
            Systems &amp; AI Engineering Index
          </h2>
          <p className="text-sm text-muted-foreground">
            Retrieval gateways, multimodal ML pipelines, and accessible full-stack builds.
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(projectItems.length).padStart(2, "0")}
        </span>
      </div>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {FILTER_OPTIONS.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "min-h-7 rounded-md border px-3 py-1 font-mono text-xs transition-colors",
                isActive
                  ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-border rounded-lg border border-border bg-card">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-background/50 sm:flex-row sm:items-start"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-sm font-medium text-foreground">
                  {project.title}
                </h3>
                <Badge
                  variant="outline"
                  className="rounded-sm border-border font-mono text-[10px] font-normal text-muted-foreground"
                >
                  {project.category}
                </Badge>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {project.status}
                </span>
              </div>
              <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="rounded-sm font-mono text-[10px] font-normal text-muted-foreground"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 text-xs sm:pt-0.5">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center gap-1 font-mono text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GitBranch className="size-3.5" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center gap-1 font-mono text-muted-foreground transition-colors hover:text-foreground"
                >
                  Live
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
