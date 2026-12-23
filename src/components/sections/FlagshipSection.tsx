"use client";

import * as React from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { OPEN_PROJECT_DRAWER_EVENT } from "@/components/interactive/CommandMenu";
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
        "Tree-sitter AST-aware parsing and chunking across 8 programming languages.",
        "768-dimensional Jina code embeddings (jinaai/jina-embeddings-v2-base-code) indexed in a SQLite-backed FAISS vector store.",
        "Dual-Mode Architecture Engine (system, offline deterministic AST dependency, and sequence diagrams) + live SSE token streaming.",
        "Verified release v1.0.0 backed by 218 passing backend tests.",
      ],
      stack: drishti.techStack,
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
        "Local-first dual persistence using Dexie.js (IndexedDB) paired with a SQLite WAL vault via Drizzle ORM.",
        "Packaged as a verified Windows NSIS desktop installer (ORBIT-Setup-1.0.0.exe).",
        "Engineered with 489 passing automated tests.",
      ],
      stack: orbit.techStack.slice(0, 7),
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
      subtitle: rag.summary,
      bullets: rag.highlights,
      stack: rag.stack,
      repoUrl: rag.repoUrl,
      pipeline: [
        {
          id: "l1-exact",
          label: "Exact + Semantic Cache",
          tech: "Redis Stack + all-MiniLM-L6-v2",
          detail:
            "Checks exact hash first, then 384-dim float32 cosine similarity (0.90 threshold, 300s TTL) to serve repeated semantic queries.",
        },
        {
          id: "l2-hybrid",
          label: "BM25 + Vector RRF",
          tech: "BM25 + KNN (RRF k=60)",
          detail:
            "Fuses sparse BM25 lexical scores with dense vector KNN rankings via Reciprocal Rank Fusion (k=60) on cache misses.",
        },
        {
          id: "l3-async",
          label: "Async Load-Tested Gateway",
          tech: "FastAPI + asyncio.to_thread + Locust",
          detail:
            "Runs CPU-bound embeddings off the event loop via asyncio.to_thread and verified throughput under Locust load tests.",
        },
      ],
      tradeoffs: [
        {
          decision: "0.90 cosine similarity threshold with 300s TTL",
          rationale:
            "Balances high semantic cache hit rates against stale or false-positive responses in dynamic RAG corpora.",
        },
        {
          decision: "Non-blocking asyncio.to_thread embedding execution",
          rationale:
            "Prevents Sentence-Transformers inference from stalling concurrent FastAPI requests.",
        },
      ],
      kind: "standard",
    },
    {
      index: "04",
      id: "project-attendly",
      title: attendly.title,
      subtitle: attendly.summary,
      bullets: attendly.highlights,
      stack: attendly.stack,
      repoUrl: attendly.repoUrl,
      pipeline: [
        {
          id: "face-voice",
          label: "Dual-Biometric Capture",
          tech: "dlib + Resemblyzer",
          detail:
            "Extracts facial embeddings via dlib and speaker voice embeddings via Resemblyzer for two-factor verification.",
        },
        {
          id: "supabase-db",
          label: "Registry & Attendance Logs",
          tech: "Supabase (PostgreSQL)",
          detail:
            "Stores enrolled student descriptors and immutable attendance events in Supabase PostgreSQL.",
        },
        {
          id: "streamlit-cloud",
          label: "Streamlit Deployment",
          tech: "Streamlit Community Cloud",
          detail:
            "Provides a lightweight browser-based verification and reporting dashboard deployed on Streamlit Community Cloud.",
        },
      ],
      tradeoffs: [
        {
          decision: "Two-factor biometric fusion (face + voice)",
          rationale:
            "Reduces single-modality spoofing risk compared to face-only attendance verification.",
        },
        {
          decision: "Managed Supabase (PostgreSQL) backend",
          rationale:
            "Keeps student registries and session logs persistent across stateless Streamlit Community Cloud restarts.",
        },
      ],
      kind: "standard",
    },
  ];
})();

interface OrbitTask {
  id: string;
  text: string;
  done: boolean;
}

const INITIAL_ORBIT_TASKS: OrbitTask[] = [
  { id: "ot-1", text: "Flush SQLite WAL vault snapshot", done: true },
  { id: "ot-2", text: "Verify Dexie.js offline schema migration", done: false },
  { id: "ot-3", text: "Test NSIS installer ORBIT-Setup-1.0.0.exe", done: false },
];

type TaskFilter = "all" | "active" | "done";

function OrbitTaskMiniWidget() {
  const [tasks, setTasks] = React.useState<OrbitTask[]>(INITIAL_ORBIT_TASKS);
  const [input, setInput] = React.useState("");
  const [filter, setFilter] = React.useState<TaskFilter>("all");

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: `ot-${Date.now()}`, text: trimmed, done: false },
      ...prev,
    ]);
    setInput("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-950/55 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-sky-400">
          <span
            className="size-1.5 rounded-full bg-emerald-400"
            aria-hidden="true"
          />
          Local-first · 0ms latency
        </span>

        <div
          role="group"
          aria-label="Filter ORBIT tasks"
          className="inline-flex rounded-md border border-slate-800/80 bg-slate-900/70 p-0.5 font-mono text-[10px]"
        >
          {(["all", "active", "done"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={cn(
                "rounded px-2 py-0.5 capitalize transition-colors",
                filter === option
                  ? "bg-sky-400/20 text-sky-300"
                  : "text-slate-400 hover:text-slate-100"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAdd} className="mt-3 flex gap-2">
        <label htmlFor="orbit-task-input" className="sr-only">
          Add a local task
        </label>
        <input
          id="orbit-task-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task (stored locally in state)..."
          className="h-8 flex-1 rounded-md border border-slate-800/90 bg-slate-900/70 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1 rounded-md border border-sky-400/40 bg-sky-400/15 px-3 font-mono text-[11px] text-sky-300 transition-colors hover:bg-sky-400/25 hover:text-white"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Add
        </button>
      </form>

      <ul className="mt-3 space-y-1.5">
        {visibleTasks.length === 0 ? (
          <li className="py-2 text-center font-mono text-[11px] text-slate-500">
            No {filter} tasks.
          </li>
        ) : (
          visibleTasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                aria-pressed={task.done}
                onClick={() => toggleTask(task.id)}
                className="flex w-full items-center gap-2.5 rounded-md border border-slate-800/60 bg-slate-900/45 px-3 py-2 text-left transition-colors hover:border-slate-700"
              >
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded border transition-colors",
                    task.done
                      ? "border-sky-400 bg-sky-400/20 text-sky-300"
                      : "border-slate-600 text-transparent"
                  )}
                >
                  <Check className="size-2.5" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    "text-xs transition-colors",
                    task.done
                      ? "text-slate-500 line-through"
                      : "text-slate-200"
                  )}
                >
                  {task.text}
                </span>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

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
      className="relative grid grid-cols-1 gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 md:grid-cols-5 md:gap-4"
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
                : "border-slate-800/80 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-100"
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
    <div className="space-y-3 border-t border-slate-800/80 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-slate-200">
          Chunking Comparison
        </span>
        <div
          role="group"
          aria-label="Chunking comparison mode"
          className="inline-flex rounded-md border border-slate-800/80 bg-slate-950/60 p-0.5"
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
          <pre className="overflow-x-auto rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 font-mono text-xs leading-relaxed text-slate-300">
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
  "SQLite WAL",
  "Drizzle ORM",
  "Electron",
];

function OrbitRingPanel() {
  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/55">
      <div className="z-10 rounded-full border border-sky-400/40 bg-slate-900/90 px-4 py-1.5 font-mono text-xs font-medium tracking-widest text-white">
        ORBIT
      </div>

      <OrbitingCircles radius={74} duration={22} iconSize={74}>
        {ORBIT_RING_STACK.slice(0, 3).map((label) => (
          <span
            key={label}
            className="rounded-md border border-white/15 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-slate-200"
          >
            {label}
          </span>
        ))}
      </OrbitingCircles>

      <OrbitingCircles radius={116} duration={30} reverse iconSize={80}>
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

  React.useEffect(() => {
    const onOpenDrawer = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail === project.id) {
        setExpanded(true);
      }
    };

    window.addEventListener(OPEN_PROJECT_DRAWER_EVENT, onOpenDrawer);
    return () => {
      window.removeEventListener(OPEN_PROJECT_DRAWER_EVENT, onOpenDrawer);
    };
  }, [project.id]);

  const activeStage =
    project.pipeline[selectedStageIdx] ?? project.pipeline[0];

  return (
    <SpotlightCard
      id={project.id}
      className="scroll-mt-24 border-slate-800/80 bg-slate-900/50 p-8 md:p-10"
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

      {/* Clean Bullet Points */}
      <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-200 marker:text-sky-400">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      {/* Playable ORBIT Task Mini-Widget */}
      {project.kind === "orbit" ? <OrbitTaskMiniWidget /> : null}

      {/* Compact Inline Tech Tags + Extension Button */}
      <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800/80 bg-slate-950/50 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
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
            <div className="mt-8 space-y-6 rounded-xl border border-slate-800/80 bg-slate-950/45 p-6 md:p-8">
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
                    <div className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-4">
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
                                : "border-slate-800/80 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-100"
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
                      <div className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-4">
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
              <div className="space-y-2.5 border-t border-slate-800/80 pt-6">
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
