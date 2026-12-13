"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { SpotlightCard } from "@/components/ui/craft/SpotlightCard";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { flagshipCaseStudies, projectItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PipelineStage {
  id: string;
  label: string;
  tech: string;
  detail: string;
}

interface UnifiedProject {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
  pipeline: PipelineStage[];
  tradeoffs: { decision: string; rationale: string }[];
  kind: "drishti" | "orbit" | "standard";
}

const UNIFIED_PROJECTS: UnifiedProject[] = (() => {
  const drishti = flagshipCaseStudies.find((s) => s.slug === "drishti")!;
  const orbit = flagshipCaseStudies.find((s) => s.slug === "orbit")!;
  const rag = projectItems.find((p) => p.id === "rag-cache-gateway")!;
  const attendly = projectItems.find((p) => p.id === "attendly")!;

  return [
    {
      index: "01",
      id: "flagship-drishti",
      title: drishti.title,
      subtitle: drishti.tagline,
      bullets: [
        drishti.problem,
        "8-language Tree-sitter AST parsing preserves intact function and class scopes before 768d Jina code embedding and FAISS indexing.",
        "Dual-mode FastAPI + Mermaid engine streams structural dependency graphs and explanations over Server-Sent Events (SSE).",
        "Verified with v1.0.0 release and 218 passing backend tests.",
      ],
      stack: drishti.techStack.slice(0, 5),
      repoUrl: drishti.repoUrl,
      pipeline: drishti.architectureNodes.map((n) => ({
        id: n.id,
        label: n.label,
        tech: n.tech,
        detail: n.detail,
      })),
      tradeoffs: drishti.keyTradeoffs,
      kind: "drishti",
    },
    {
      index: "02",
      id: "flagship-orbit",
      title: orbit.title,
      subtitle: orbit.tagline,
      bullets: [
        orbit.problem,
        "Optimistic client state via Zustand + Dexie.js (IndexedDB) paired with durable relational SQLite + Drizzle ORM persistence.",
        "Strict Zod schema validation at storage boundaries with keyboard-first navigation and dnd-kit drag-and-drop.",
        "Verified with v1.0.0 release, 489 passing tests, and Desktop .exe + Web targets.",
      ],
      stack: orbit.techStack.slice(0, 5),
      repoUrl: orbit.repoUrl,
      pipeline: orbit.architectureNodes.map((n) => ({
        id: n.id,
        label: n.label,
        tech: n.tech,
        detail: n.detail,
      })),
      tradeoffs: orbit.keyTradeoffs,
      kind: "orbit",
    },
    {
      index: "03",
      id: "project-rag-cache-gateway",
      title: rag.title,
      subtitle:
        "FastAPI and Redis Stack semantic caching gateway for low-latency LLM retrieval",
      bullets: [
        "Eliminates redundant LLM inference calls by tiering exact-hash lookups ahead of dense vector similarity matching.",
        "Falls back to hybrid BM25 lexical + dense vector retrieval via SentenceTransformers when cache similarity misses.",
        "Built in Python with FastAPI and Redis Stack for deterministic, inspectable retrieval routing.",
      ],
      stack: rag.stack.slice(0, 5),
      repoUrl: rag.repoUrl,
      pipeline: [
        {
          id: "l1-hash",
          label: "Exact Hash Lookup",
          tech: "Redis Stack",
          detail:
            "Normalized prompt hashing checks for deterministic O(1) cache hits before invoking any embedding model.",
        },
        {
          id: "l2-vector",
          label: "Dense Vector Similarity",
          tech: "SentenceTransformers + Redis",
          detail:
            "Embeds incoming queries and evaluates cosine similarity against cached semantic responses.",
        },
        {
          id: "l3-hybrid",
          label: "BM25 + Dense Hybrid",
          tech: "FastAPI + BM25",
          detail:
            "Combines lexical BM25 scoring with dense retrieval on cache misses to ground downstream generation.",
        },
      ],
      tradeoffs: [
        {
          decision: "Three-tier lookup before LLM invocation",
          rationale:
            "Keeps exact and near-duplicate queries off the inference path while preserving recall via hybrid fallback.",
        },
        {
          decision: "Redis Stack as unified cache and vector store",
          rationale:
            "Avoids splitting exact-key caching and vector similarity across separate operational datastores.",
        },
      ],
      kind: "standard",
    },
    {
      index: "04",
      id: "project-attendly",
      title: attendly.title,
      subtitle:
        "Multimodal student attendance fusing facial, voice, and QR-code session verification",
      bullets: [
        "Fuses 128d facial embeddings (dlib) with speaker verification embeddings (Resemblyzer) to prevent single-modality spoofing.",
        "Binds biometric verification to time-scoped QR-code session enrollment.",
        "Backed by Streamlit UI and Supabase PostgreSQL for structured attendance records.",
      ],
      stack: attendly.stack.slice(0, 5),
      repoUrl: attendly.repoUrl,
      pipeline: [
        {
          id: "qr-session",
          label: "QR Session Enrollment",
          tech: "Streamlit + QR",
          detail:
            "Generates time-scoped session tokens to anchor attendance check-ins to a live classroom window.",
        },
        {
          id: "biometric-fusion",
          label: "Face + Voice Embeddings",
          tech: "dlib + Resemblyzer",
          detail:
            "Extracts 128d facial descriptors and speaker embeddings, requiring multimodal match confirmation.",
        },
        {
          id: "pg-persistence",
          label: "Attendance Ledger",
          tech: "Supabase + PostgreSQL",
          detail:
            "Persists verified attendance events with relational student and session foreign keys.",
        },
      ],
      tradeoffs: [
        {
          decision: "Dual-biometric fusion over face-only check-in",
          rationale:
            "Pairing dlib face descriptors with Resemblyzer voice embeddings raises spoof resistance without specialized hardware.",
        },
        {
          decision: "Supabase PostgreSQL for session state",
          rationale:
            "Provides relational integrity across student rosters, QR sessions, and audit logs.",
        },
      ],
      kind: "standard",
    },
  ];
})();

function DrishtiBeamPipeline({
  pipeline,
  selectedIdx,
  onSelect,
}: {
  pipeline: PipelineStage[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const node0Ref = React.useRef<HTMLButtonElement>(null);
  const node1Ref = React.useRef<HTMLButtonElement>(null);
  const node2Ref = React.useRef<HTMLButtonElement>(null);
  const node3Ref = React.useRef<HTMLButtonElement>(null);
  const node4Ref = React.useRef<HTMLButtonElement>(null);
  const nodeRefs = React.useMemo(
    () => [node0Ref, node1Ref, node2Ref, node3Ref, node4Ref],
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-4 md:grid-cols-5 md:gap-4"
    >
      {pipeline.map((stage, idx) => {
        const isSelected = idx === selectedIdx;
        return (
          <button
            key={stage.id}
            ref={nodeRefs[idx]}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(idx)}
            className={cn(
              "relative z-10 rounded-lg border p-3 text-left transition-colors",
              isSelected
                ? "border-sky-400/60 bg-sky-400/10 text-white"
                : "border-white/10 bg-slate-900/80 text-slate-400 hover:border-white/25 hover:text-slate-100"
            )}
          >
            <div className="font-mono text-[10px] tabular-nums text-sky-400">
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-100">
              {stage.label}
            </div>
          </button>
        );
      })}

      {[0, 1, 2, 3].map((idx) => (
        <AnimatedBeam
          key={idx}
          containerRef={containerRef}
          fromRef={nodeRefs[idx]}
          toRef={nodeRefs[idx + 1]}
          duration={2.8}
          delay={idx * 0.35}
          pathColor="rgba(148,163,184,0.22)"
          pathOpacity={0.4}
          gradientStartColor="#38BDF8"
          gradientStopColor="#818CF8"
          className="hidden md:block"
        />
      ))}
    </div>
  );
}

function DrishtiAstComparison() {
  const [mode, setMode] = React.useState<"naive" | "ast">("ast");

  return (
    <div className="space-y-3 border-t border-white/10 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-slate-200">
          Chunking Comparison
        </span>
        <div
          role="group"
          aria-label="Chunking comparison mode"
          className="inline-flex rounded-md border border-white/10 bg-slate-950/60 p-0.5"
        >
          <button
            type="button"
            aria-pressed={mode === "naive"}
            onClick={() => setMode("naive")}
            className={cn(
              "rounded px-2.5 py-1 font-mono text-[11px] transition-colors",
              mode === "naive"
                ? "bg-slate-100 text-slate-950"
                : "text-slate-400 hover:text-slate-100"
            )}
          >
            Naive Fixed-Window
          </button>
          <button
            type="button"
            aria-pressed={mode === "ast"}
            onClick={() => setMode("ast")}
            className={cn(
              "rounded px-2.5 py-1 font-mono text-[11px] transition-colors",
              mode === "ast"
                ? "bg-sky-400 text-slate-950"
                : "text-slate-400 hover:text-slate-100"
            )}
          >
            Tree-sitter AST
          </button>
        </div>
      </div>

      {mode === "naive" ? (
        <div className="space-y-2">
          <pre className="overflow-x-auto rounded-lg border border-white/10 bg-slate-950/70 p-4 font-mono text-xs leading-relaxed text-slate-300">
            <code>{`export async function indexRepo(path: string) {
  const tree = parser.parse(readFile(path));
  try {
    const nodes = extractSymbols(tree.rootNode);`}</code>
            <span className="my-2 block border-y border-dashed border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[11px] text-amber-200">
              ✕ 512-token boundary split — try/catch scope severed
            </span>
            <code className="text-slate-500">{`    return await faissIndex.upsert(nodes);
  } catch (err) {
    logger.error("AST parse failure", err);
  }
}`}</code>
          </pre>
          <p className="font-mono text-[11px] text-slate-400">
            Fixed-window slicing breaks syntactic boundaries and loses enclosing error-handling context.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <pre className="overflow-x-auto rounded-lg border border-sky-400/30 bg-slate-950/70 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{`export async function indexRepo(path: string) {
  const tree = parser.parse(readFile(path));
  try {
    const nodes = extractSymbols(tree.rootNode);
    return await faissIndex.upsert(nodes);
  } catch (err) {
    logger.error("AST parse failure", err);
  }
}`}</code>
          </pre>
          <p className="font-mono text-[11px] text-sky-400">
            Intact function_declaration AST node → 768d Jina code embedding → SSE architectural explanation.
          </p>
        </div>
      )}
    </div>
  );
}

const ORBIT_RING_STACK = [
  "Next.js 16",
  "Dexie.js",
  "SQLite",
  "Drizzle ORM",
  "Electron",
];

function OrbitRingPanel() {
  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/55">
      <div className="z-10 rounded-full border border-sky-400/40 bg-slate-900/90 px-4 py-1.5 font-mono text-xs font-medium tracking-widest text-white">
        ORBIT
      </div>

      <OrbitingCircles radius={74} duration={22} iconSize={70}>
        {ORBIT_RING_STACK.slice(0, 3).map((label) => (
          <span
            key={label}
            className="rounded-md border border-white/15 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-slate-200"
          >
            {label}
          </span>
        ))}
      </OrbitingCircles>

      <OrbitingCircles radius={116} duration={30} reverse iconSize={78}>
        {ORBIT_RING_STACK.slice(3).map((label) => (
          <span
            key={label}
            className="rounded-md border border-indigo-400/30 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-indigo-300"
          >
            {label}
          </span>
        ))}
      </OrbitingCircles>
    </div>
  );
}

function ProjectCard({ project }: { project: UnifiedProject }) {
  const [expanded, setExpanded] = React.useState(false);
  const [selectedStageIdx, setSelectedStageIdx] = React.useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeStage =
    project.pipeline[selectedStageIdx] ?? project.pipeline[0];

  return (
    <SpotlightCard
      id={project.id}
      className="scroll-mt-24 p-8 md:p-10"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-mono text-xs tabular-nums text-sky-400">
            {project.index}
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            {project.title}
          </h3>
        </div>

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-slate-300 transition-colors hover:text-sky-400"
          >
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <p className="mt-2 text-sm text-slate-400 sm:text-base">
        {project.subtitle}
      </p>

      {/* Clean 3-4 Bullet Points with luminous #38BDF8 markers */}
      <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-200 marker:text-sky-400">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      {/* Compact Inline Tech Tags + Extension Button */}
      <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-slate-950/50 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex shrink-0 items-center self-start rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 font-mono text-xs text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/15 hover:text-white sm:self-auto"
        >
          {expanded
            ? "− Hide details"
            : "+ See architecture & technical details"}
        </button>
      </div>

      {/* Expanded Architecture Drawer */}
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, height: 0 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-8 space-y-6 rounded-xl border border-white/10 bg-slate-950/45 p-6 md:p-8">
              {project.kind === "drishti" ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      5-Stage AnimatedBeam Pipeline
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      Click any stage
                    </span>
                  </div>
                  <DrishtiBeamPipeline
                    pipeline={project.pipeline}
                    selectedIdx={selectedStageIdx}
                    onSelect={setSelectedStageIdx}
                  />
                  {activeStage ? (
                    <div className="rounded-lg border border-white/10 bg-slate-900/70 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-white">
                          {activeStage.label}
                        </span>
                        <span className="font-mono text-[11px] text-sky-400">
                          {activeStage.tech}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {activeStage.detail}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div
                  className={cn(
                    "grid gap-6",
                    project.kind === "orbit" ? "lg:grid-cols-12 lg:items-center" : ""
                  )}
                >
                  <div
                    className={cn(
                      "space-y-3",
                      project.kind === "orbit" ? "lg:col-span-7" : ""
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Architecture Pipeline
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        Select stage
                      </span>
                    </div>

                    <div
                      className={cn(
                        "grid grid-cols-1 gap-2",
                        project.pipeline.length === 4
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-3"
                      )}
                    >
                      {project.pipeline.map((stage, idx) => {
                        const isSelected = idx === selectedStageIdx;
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedStageIdx(idx)}
                            className={cn(
                              "rounded-lg border p-3 text-left transition-colors",
                              isSelected
                                ? "border-sky-400/60 bg-sky-400/10 text-white"
                                : "border-white/10 bg-slate-900/70 text-slate-400 hover:border-white/25 hover:text-slate-100"
                            )}
                          >
                            <div className="font-mono text-[10px] tabular-nums text-sky-400">
                              {String(idx + 1).padStart(2, "0")}
                            </div>
                            <div className="mt-1 text-xs font-medium text-slate-100">
                              {stage.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {activeStage ? (
                      <div className="rounded-lg border border-white/10 bg-slate-900/70 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium text-white">
                            {activeStage.label}
                          </span>
                          <span className="font-mono text-[11px] text-sky-400">
                            {activeStage.tech}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {activeStage.detail}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  {project.kind === "orbit" ? (
                    <div className="lg:col-span-5">
                      <OrbitRingPanel />
                    </div>
                  ) : null}
                </div>
              )}

              {/* Key Engineering Trade-offs */}
              <div className="space-y-2.5 border-t border-white/10 pt-6">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Engineering Trade-offs
                </span>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-indigo-400">
                  {project.tradeoffs.map((item) => (
                    <li key={item.decision}>
                      <span className="font-medium text-white">
                        {item.decision}:
                      </span>{" "}
                      {item.rationale}
                    </li>
                  ))}
                </ul>
              </div>

              {project.kind === "drishti" ? <DrishtiAstComparison /> : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </SpotlightCard>
  );
}

export function FlagshipSection() {
  return (
    <section
      id="flagship"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-12 flex items-baseline justify-between">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Selected Engineering Work
          </h2>
          <p className="text-sm text-slate-400">
            Expand any system below to inspect its architecture pipeline and trade-offs.
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-slate-400">
          01 — 04
        </span>
      </div>

      <div className="space-y-12">
        {UNIFIED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
