"use client";

import * as React from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import TiltedCard from "@/components/TiltedCard";
import { Badge } from "@/components/ui/badge";
import { projectItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function RagCacheSchematic() {
  const [activeTier, setActiveTier] = React.useState(0);
  const tiers = [
    { name: "Exact Hash", hint: "L1 Redis", detail: "O(1) deterministic cache hit" },
    { name: "Dense Vector", hint: "L2 Cosine", detail: "Semantic similarity threshold" },
    { name: "BM25 Hybrid", hint: "L3 Lexical", detail: "Lexical + dense fallback fusion" },
  ];

  return (
    <div className="mb-6 space-y-3 rounded-xl border border-white/[0.08] bg-black/70 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
        <span>3-Tier Cache Lookup</span>
        <span className="text-sky-400">{tiers[activeTier]?.detail}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {tiers.map((tier, idx) => {
          const isActive = idx === activeTier;
          return (
            <button
              key={tier.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTier(idx)}
              className={cn(
                "rounded-lg border p-2.5 text-left transition-colors",
                isActive
                  ? "border-sky-400/50 bg-sky-400/10 text-white"
                  : "border-white/[0.08] bg-[#08080a] text-zinc-400 hover:border-white/[0.2] hover:text-zinc-200"
              )}
            >
              <div className="font-mono text-[10px] text-zinc-500">
                {tier.hint}
              </div>
              <div className="mt-1 font-mono text-xs font-medium">
                {tier.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AttendlySchematic() {
  return (
    <div className="mb-6 space-y-3 rounded-xl border border-white/[0.08] bg-black/70 p-4">
      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
        Multimodal Verification Flow
      </div>
      <div className="grid grid-cols-3 items-center gap-2 font-mono text-[11px]">
        <div className="rounded-lg border border-white/[0.08] bg-[#08080a] px-3 py-2.5 text-center text-zinc-200">
          dlib Face 128d
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-[#08080a] px-3 py-2.5 text-center text-zinc-200">
          Resemblyzer Voice
        </div>
        <div className="rounded-lg border border-sky-400/35 bg-sky-400/10 px-3 py-2.5 text-center text-sky-300">
          QR Session
        </div>
      </div>
    </div>
  );
}

export function ProjectsIndexSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <div className="mb-12 flex items-baseline justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Systems &amp; AI Index
          </h2>
          <p className="text-sm text-zinc-400 sm:text-base">
            Focused retrieval and multimodal computer vision architectures.
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-zinc-500">
          {String(projectItems.length).padStart(2, "0")}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {projectItems.map((project) => (
          <TiltedCard
            key={project.id}
            rotateAmplitude={5}
            scaleOnHover={1.01}
            glare={0.06}
            radius={16}
            containerHeight="100%"
            containerWidth="100%"
            className="h-full"
          >
            <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#08080a] p-8 md:p-10">
              <div>
                {project.id === "rag-cache-gateway" ? (
                  <RagCacheSchematic />
                ) : (
                  <AttendlySchematic />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  <Badge
                    variant="outline"
                    className="rounded-md border-white/[0.08] font-mono text-[10px] font-normal text-zinc-400"
                  >
                    {project.category}
                  </Badge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="rounded-md border-white/[0.08] bg-black font-mono text-[11px] font-normal text-zinc-300"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>

                <div className="flex shrink-0 items-center gap-3 text-xs">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="VIEW REPO"
                      className="inline-flex min-h-6 items-center gap-1 font-mono text-zinc-300 transition-colors hover:text-sky-400"
                    >
                      <GitBranch className="size-3.5" aria-hidden="true" />
                      GitHub
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </TiltedCard>
        ))}
      </div>
    </section>
  );
}
