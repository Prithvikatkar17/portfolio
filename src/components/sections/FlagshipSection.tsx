"use client";

import * as React from "react";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { flagshipCaseStudies } from "@/data/portfolio";
import type { FlagshipCaseStudy } from "@/types/portfolio";
import { cn } from "@/lib/utils";

function FlagshipCard({ study }: { study: FlagshipCaseStudy }) {
  const [selectedNodeId, setSelectedNodeId] = React.useState<string>(
    study.architectureNodes[0]?.id ?? ""
  );

  const selectedNode =
    study.architectureNodes.find((node) => node.id === selectedNodeId) ??
    study.architectureNodes[0];

  const incomingEdge = study.architectureEdges.find(
    (edge) => edge.to === selectedNode?.id
  );
  const outgoingEdge = study.architectureEdges.find(
    (edge) => edge.from === selectedNode?.id
  );

  return (
    <article className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/25">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-1.5">
          <h3 className="text-base font-medium tracking-tight text-foreground">
            {study.title}
          </h3>
          <p className="text-sm text-muted-foreground">{study.tagline}</p>
        </div>

        <div className="flex shrink-0 items-center gap-3 text-xs">
          {study.repoUrl ? (
            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-1 font-mono text-muted-foreground transition-colors hover:text-foreground"
            >
              <GitBranch className="size-3.5" aria-hidden="true" />
              Source
            </a>
          ) : null}
          {study.liveUrl ? (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-1 font-mono text-muted-foreground transition-colors hover:text-foreground"
            >
              Live
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {study.problem}
      </p>

      <Separator className="my-5" />

      <Tabs defaultValue="architecture" className="w-full">
        <TabsList className="h-8 bg-background p-0.5">
          <TabsTrigger value="architecture" className="text-xs">
            Architecture Pipeline
          </TabsTrigger>
          <TabsTrigger value="tradeoffs" className="text-xs">
            Key Trade-offs
          </TabsTrigger>
          <TabsTrigger value="verification" className="text-xs">
            Verification &amp; Stack
          </TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="mt-5 space-y-5">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
            {study.architectureNodes.map((node, index) => {
              const isSelected = node.id === selectedNode?.id;
              const edge = study.architectureEdges.find(
                (item) => item.from === node.id
              );

              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={cn(
                      "group flex flex-1 flex-col justify-between rounded-md border p-3 text-left transition-colors",
                      isSelected
                        ? "border-foreground bg-accent text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {node.layer}
                      </span>
                    </div>
                    <div className="mt-2 space-y-0.5">
                      <div className="text-xs font-medium text-foreground">
                        {node.label}
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground">
                        {node.tech}
                      </div>
                    </div>
                  </button>

                  {index < study.architectureNodes.length - 1 ? (
                    <div
                      className="flex items-center justify-center py-0.5 lg:px-0.5 lg:py-0"
                      aria-hidden="true"
                    >
                      <ArrowRight className="size-3.5 rotate-90 text-muted-foreground/70 lg:rotate-0" />
                    </div>
                  ) : null}
                  {index < study.architectureNodes.length - 1 && edge?.protocol ? (
                    <span className="sr-only">
                      connects via {edge.protocol} to
                    </span>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>

          {selectedNode ? (
            <div className="rounded-md border border-border bg-background p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Node Inspector
                  </span>
                  <span className="text-muted-foreground" aria-hidden="true">
                    /
                  </span>
                  <span className="text-xs font-medium text-foreground">
                    {selectedNode.label}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="rounded-sm border-border font-mono text-[10px] font-normal text-muted-foreground"
                >
                  {selectedNode.tech}
                </Badge>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                {selectedNode.detail}
              </p>

              {(incomingEdge || outgoingEdge) ? (
                <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-border pt-2.5 font-mono text-[11px] text-muted-foreground">
                  {incomingEdge?.protocol ? (
                    <span>In: {incomingEdge.protocol}</span>
                  ) : null}
                  {outgoingEdge?.protocol ? (
                    <span>Out: {outgoingEdge.protocol}</span>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </TabsContent>

        <TabsContent value="tradeoffs" className="mt-5">
          <ul className="space-y-3">
            {study.keyTradeoffs.map((item) => (
              <li
                key={item.decision}
                className="rounded-md border border-border bg-background p-3.5"
              >
                <div className="text-xs font-medium text-foreground">
                  {item.decision}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.rationale}
                </p>
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="verification" className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-md border border-border bg-background px-3.5 py-2.5"
              >
                <div className="font-mono text-[11px] text-muted-foreground">
                  {metric.label}
                </div>
                <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-foreground">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {study.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="rounded-sm font-mono text-[11px] font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}

export function FlagshipSection() {
  return (
    <section id="flagship" className="scroll-mt-20 py-12">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-medium tracking-tight text-foreground">
            Flagship Case Studies
          </h2>
          <p className="text-sm text-muted-foreground">
            Interactive architecture pipelines, system boundaries, and engineering trade-offs.
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {String(flagshipCaseStudies.length).padStart(2, "0")}
        </span>
      </div>

      <div className="space-y-6">
        {flagshipCaseStudies.map((study) => (
          <FlagshipCard key={study.slug} study={study} />
        ))}
      </div>
    </section>
  );
}
