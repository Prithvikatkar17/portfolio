"use client";

import * as React from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { OPEN_PROJECT_DRAWER_EVENT } from "@/components/interactive/CommandMenu";
import { flagshipCaseStudies, projectItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PipelineStage {
  id: string;
  label: string;
  tech: string;
  detail: string;
}

interface FlagshipProject {
  index: string;
  id: string;
  title: string;
  tagline: string;
  version: string;
  testBadge: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
  pipeline: PipelineStage[];
  tradeoffs: { decision: string; rationale: string }[];
  kind: "drishti" | "orbit";
}

interface SecondaryProject {
  index: string;
  id: string;
  title: string;
  summary: string;
  specTag: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
  pipeline: PipelineStage[];
  tradeoffs: { decision: string; rationale: string }[];
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = (() => {
  const drishti = flagshipCaseStudies.find((s) => s.slug === "drishti")!;
  const orbit = flagshipCaseStudies.find((s) => s.slug === "orbit")!;

  return [
    {
      index: "01",
      id: "flagship-drishti",
      title: drishti.title,
      tagline: drishti.tagline,
      version: "v1.0.0",
      testBadge: "218 BACKEND TESTS",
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
      tagline: orbit.tagline,
      version: "v1.0.0",
      testBadge: "489 AUTOMATED TESTS",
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
  ];
})();

const SECONDARY_PROJECTS: SecondaryProject[] = (() => {
  const rag = projectItems.find((p) => p.id === "rag-cache-gateway")!;
  const attendly = projectItems.find((p) => p.id === "attendly")!;

  return [
    {
      index: "03",
      id: "project-rag-cache-gateway",
      title: rag.title,
      summary: rag.summary,
      specTag: "0.90 COSINE · RRF k=60",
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
    },
    {
      index: "04",
      id: "project-attendly",
      title: attendly.title,
      summary: attendly.summary,
      specTag: "DLIB + RESEMBLYZER · SUPABASE",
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
    },
  ];
})();

/* -------------------------------------------------------------------------- */
/* DRISHTI Interactive Pipeline Diagram (Right Column)                        */
/* -------------------------------------------------------------------------- */

function DrishtiPipelineDiagram({
  pipeline,
  selectedIdx,
  onSelect,
}: {
  pipeline: PipelineStage[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const activeStage = pipeline[selectedIdx] ?? pipeline[0];

  return (
    <div className="flex h-full flex-col justify-between border border-[#262624] bg-[#111110] p-5">
      <div className="mb-4 flex items-center justify-between border-b border-[#262624] pb-3">
        <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
          INGESTION &amp; QUERY PIPELINE
        </span>
        <span className="font-mono text-[10px] tracking-[0.08em] text-[#D97757] uppercase">
          INTERACTIVE
        </span>
      </div>

      <div className="space-y-0">
        {pipeline.map((stage, idx) => {
          const isActive = idx === selectedIdx;
          const isConnectorActive =
            idx === selectedIdx || idx === selectedIdx - 1;

          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(idx)}
                className={cn(
                  "group flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-colors",
                  isActive
                    ? "border-[#D97757] bg-[#1B1B19] text-[#F4F2EE]"
                    : "border-[#262624] bg-[#151514] text-[#9A9893] hover:border-[#4A4945] hover:text-[#F4F2EE]"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums tracking-[0.08em]",
                      isActive ? "text-[#D97757]" : "text-[#9A9893]"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#F4F2EE]">
                    {stage.label}
                  </span>
                </div>
                <span className="hidden font-mono text-[10px] tracking-[0.06em] text-[#9A9893] uppercase sm:inline">
                  {stage.tech}
                </span>
              </button>

              {idx < pipeline.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="flex h-3.5 items-center pl-5"
                >
                  <span
                    className={cn(
                      "block h-full w-px transition-colors",
                      isConnectorActive ? "bg-[#D97757]" : "bg-[#262624]"
                    )}
                  />
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>

      {activeStage ? (
        <div className="mt-4 border-t border-[#262624] pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.08em] text-[#F4F2EE] uppercase">
              STAGE {String(selectedIdx + 1).padStart(2, "0")} ·{" "}
              {activeStage.label}
            </span>
            <span className="font-mono text-[10px] tracking-[0.06em] text-[#D97757]">
              {activeStage.tech}
            </span>
          </div>
          <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#9A9893]">
            {activeStage.detail}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DRISHTI AST Comparison (Inside Drawer)                                     */
/* -------------------------------------------------------------------------- */

function DrishtiAstComparison() {
  const [mode, setMode] = React.useState<"naive" | "ast">("ast");

  return (
    <div className="space-y-3 border-t border-[#262624] pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
          CHUNKING COMPARISON
        </span>
        <div
          role="group"
          aria-label="Chunking comparison mode"
          className="inline-flex border border-[#262624] bg-[#151514] p-0.5"
        >
          <button
            type="button"
            aria-pressed={mode === "naive"}
            onClick={() => setMode("naive")}
            className={cn(
              "px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors",
              mode === "naive"
                ? "bg-[#F4F2EE] text-[#0E0E0E]"
                : "text-[#9A9893] hover:text-[#F4F2EE]"
            )}
          >
            Naive Fixed-Window
          </button>
          <button
            type="button"
            aria-pressed={mode === "ast"}
            onClick={() => setMode("ast")}
            className={cn(
              "px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors",
              mode === "ast"
                ? "bg-[#D97757] text-[#0E0E0E]"
                : "text-[#9A9893] hover:text-[#F4F2EE]"
            )}
          >
            Tree-sitter AST
          </button>
        </div>
      </div>

      {mode === "naive" ? (
        <div className="space-y-2">
          <pre className="overflow-x-auto border border-[#262624] bg-[#0E0E0E] p-4 font-mono text-xs leading-relaxed text-[#9A9893]">
            <code>{`export async function indexRepo(path: string) {
  const tree = parser.parse(readFile(path));
  try {
    const nodes = extractSymbols(tree.rootNode);`}</code>
            <span className="my-2 block border-y border-dashed border-[#4A4945] bg-[#1B1B19] px-2 py-0.5 text-[11px] text-[#F4F2EE]">
              ✕ 512-token boundary split — try/catch scope severed
            </span>
            <code>{`    return await faissIndex.upsert(nodes);
  } catch (err) {
    logger.error("AST parse failure", err);
  }
}`}</code>
          </pre>
          <p className="font-mono text-[11px] text-[#9A9893]">
            Fixed-window slicing breaks syntactic boundaries and loses enclosing
            error-handling context.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <pre className="overflow-x-auto border border-[#D97757]/50 bg-[#0E0E0E] p-4 font-mono text-xs leading-relaxed text-[#F4F2EE]">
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
          <p className="font-mono text-[11px] text-[#D97757]">
            Intact function_declaration AST node → 768-d Jina code embedding →
            SSE architectural explanation.
          </p>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ORBIT Playable Task Mini-Widget (Right Column)                             */
/* -------------------------------------------------------------------------- */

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
    <div className="flex h-full flex-col justify-between border border-[#262624] bg-[#111110] p-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262624] pb-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#F4F2EE]">
            <span
              className="size-1.5 rounded-full bg-[#D97757]"
              aria-hidden="true"
            />
            Local-first · 0ms latency
          </span>

          <div
            role="group"
            aria-label="Filter ORBIT tasks"
            className="inline-flex border border-[#262624] bg-[#151514] p-0.5 font-mono text-[10px] tracking-[0.08em] uppercase"
          >
            {(["all", "active", "done"] as const).map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(option)}
                  className={cn(
                    "border-b px-2 py-0.5 transition-colors",
                    isActive
                      ? "border-[#D97757] text-[#F4F2EE]"
                      : "border-transparent text-[#9A9893] hover:text-[#F4F2EE]"
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleAdd} className="mt-4 flex gap-2">
          <label htmlFor="orbit-task-input" className="sr-only">
            Add a local task
          </label>
          <input
            id="orbit-task-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a task (local state)..."
            className="h-9 flex-1 border border-[#262624] bg-[#151514] px-3 font-sans text-xs text-[#F4F2EE] placeholder:text-[#9A9893] focus:border-[#4A4945] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1 bg-[#F4F2EE] px-3 font-mono text-[10px] font-medium tracking-[0.08em] text-[#0E0E0E] uppercase transition-opacity hover:opacity-85"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add
          </button>
        </form>

        <ul className="mt-4 divide-y divide-[#262624] border-y border-[#262624]">
          {visibleTasks.length === 0 ? (
            <li className="py-4 text-center font-mono text-[11px] tracking-[0.06em] text-[#9A9893] uppercase">
              No {filter} tasks
            </li>
          ) : (
            visibleTasks.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  aria-pressed={task.done}
                  onClick={() => toggleTask(task.id)}
                  className="flex w-full items-center gap-3 bg-[#151514] px-3 py-2.5 text-left transition-colors hover:bg-[#1B1B19]"
                >
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center border transition-colors",
                      task.done
                        ? "border-[#D97757] bg-[#D97757] text-[#0E0E0E]"
                        : "border-[#4A4945] text-transparent"
                    )}
                  >
                    <Check className="size-2.5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "font-sans text-xs transition-colors",
                      task.done
                        ? "text-[#9A9893] line-through"
                        : "text-[#F4F2EE]"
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

      <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[#9A9893] uppercase">
        <span>{tasks.filter((t) => !t.done).length} ACTIVE</span>
        <span>{tasks.filter((t) => t.done).length} DONE</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Flagship Stacking Sticky Card (DRISHTI & ORBIT)                            */
/* -------------------------------------------------------------------------- */

function FlagshipStickyCard({
  project,
  stickyClass,
}: {
  project: FlagshipProject;
  stickyClass: string;
}) {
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
    <article
      id={project.id}
      className={cn(
        "scroll-mt-24 border border-[#262624] bg-[#151514] shadow-[0_-24px_60px_rgba(0,0,0,0.75)] transition-colors hover:border-[#4A4945]",
        // Release sticky positioning while drawer is expanded so long content scrolls cleanly
        expanded ? "relative z-30" : stickyClass
      )}
    >
      {/* Top Strip: Full-Width Hairline Bar */}
      <header className="flex flex-col justify-between gap-3 border-b border-[#262624] px-6 py-4 sm:flex-row sm:items-center md:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#D97757] uppercase">
            {project.index} /
          </span>
          <h3 className="font-display text-lg font-semibold tracking-[-0.03em] text-[#F4F2EE] sm:text-xl">
            {project.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase">
          <span className="border border-[#262624] bg-[#111110] px-2.5 py-1 text-[#F4F2EE]">
            {project.version}
          </span>
          <span className="border border-[#262624] bg-[#111110] px-2.5 py-1 text-[#9A9893]">
            {project.testBadge}
          </span>
        </div>
      </header>

      {/* 2-Column Editorial Split */}
      <div className="grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Narrative & Controls */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div className="space-y-5">
            <p className="font-sans text-sm leading-relaxed text-[#9A9893] sm:text-base">
              {project.tagline}
            </p>

            <ul className="list-disc space-y-2.5 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#4A4945]">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 pt-2">
            {/* Monospace Hairline Tech Stack Chips */}
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#262624] bg-[#111110] px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#9A9893] uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex h-10 items-center bg-[#F4F2EE] px-4 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0E0E0E] uppercase transition-opacity hover:opacity-85"
              >
                {expanded ? "− CLOSE ARCHITECTURE" : "+ INSPECT ARCHITECTURE"}
              </button>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 border border-[#262624] bg-[#111110] px-4 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="size-3.5 text-[#9A9893]"
                    aria-hidden="true"
                  />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive Showcase */}
        <div className="lg:col-span-6">
          {project.kind === "drishti" ? (
            <DrishtiPipelineDiagram
              pipeline={project.pipeline}
              selectedIdx={selectedStageIdx}
              onSelect={setSelectedStageIdx}
            />
          ) : (
            <OrbitTaskMiniWidget />
          )}
        </div>
      </div>

      {/* Expandable Architecture Drawer */}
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
            <div className="space-y-6 border-t border-[#262624] bg-[#111110] p-6 md:p-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
                    {project.kind === "drishti"
                      ? "INGESTION & QUERY FLOW"
                      : "LOCAL-FIRST SYNC ARCHITECTURE"}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-[#9A9893] uppercase">
                    SELECT STAGE
                  </span>
                </div>

                <div
                  className={cn(
                    "grid grid-cols-1 gap-2",
                    project.pipeline.length === 5
                      ? "sm:grid-cols-2 lg:grid-cols-5"
                      : "sm:grid-cols-2 lg:grid-cols-4"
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
                          "border p-3 text-left transition-colors",
                          isSelected
                            ? "border-[#D97757] bg-[#1B1B19] text-[#F4F2EE]"
                            : "border-[#262624] bg-[#151514] text-[#9A9893] hover:border-[#4A4945] hover:text-[#F4F2EE]"
                        )}
                      >
                        <div className="font-mono text-[10px] tabular-nums tracking-[0.08em] text-[#D97757]">
                          {String(idx + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-1 font-mono text-[11px] font-medium text-[#F4F2EE]">
                          {stage.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {activeStage ? (
                  <div className="border border-[#262624] bg-[#151514] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.06em] text-[#F4F2EE] uppercase">
                        {activeStage.label}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.06em] text-[#D97757]">
                        {activeStage.tech}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#9A9893]">
                      {activeStage.detail}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="space-y-3 border-t border-[#262624] pt-6">
                <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
                  KEY ENGINEERING TRADE-OFFS
                </span>
                <ul className="list-disc space-y-2 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757]">
                  {project.tradeoffs.map((item) => (
                    <li key={item.decision}>
                      <span className="font-medium text-[#F4F2EE]">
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
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Details.so-Style Editorial Index Rows (03 RAG Cache Gateway & 04 Attendly) */
/* -------------------------------------------------------------------------- */

function SecondaryIndexRow({ project }: { project: SecondaryProject }) {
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
    <article id={project.id} className="scroll-mt-24">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="group relative grid w-full grid-cols-1 items-baseline gap-4 overflow-hidden py-6 text-left transition-colors md:py-8 lg:grid-cols-12"
      >
        {/* Subtle matte hover sweep */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-[#151514] transition-transform duration-300 ease-out",
            expanded
              ? "translate-y-0"
              : "translate-y-full group-hover:translate-y-0"
          )}
        />

        {/* Col 1: Monospace Index */}
        <span
          className={cn(
            "relative z-10 font-mono text-xs tabular-nums tracking-[0.08em] transition-colors lg:col-span-1 lg:pl-4",
            expanded
              ? "text-[#D97757]"
              : "text-[#9A9893] group-hover:text-[#D97757]"
          )}
        >
          {project.index}
        </span>

        {/* Col 2: Title + 1-line summary */}
        <div className="relative z-10 space-y-1.5 lg:col-span-6">
          <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-[#F4F2EE] transition-transform duration-200 group-hover:translate-x-1 md:text-2xl">
            {project.title}
          </h3>
          <p className="font-sans text-sm leading-relaxed text-[#9A9893]">
            {project.summary}
          </p>
        </div>

        {/* Col 3: Key technical spec tag */}
        <span className="relative z-10 font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase lg:col-span-3">
          {project.specTag}
        </span>

        {/* Col 4: Minimal toggle indicator */}
        <span className="relative z-10 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase lg:col-span-2 lg:pr-4 lg:text-right">
          {expanded ? "− CLOSE" : "+ SPECS"}
        </span>
      </button>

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
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-6 border-t border-[#262624] bg-[#111110] p-6 md:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <ul className="max-w-3xl list-disc space-y-2 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757]">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[#262624] bg-[#151514] px-3.5 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE] uppercase transition-colors hover:border-[#4A4945]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="size-3.5 text-[#9A9893]"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#262624] bg-[#151514] px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#9A9893] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-3 border-t border-[#262624] pt-5">
                <span className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
                  ARCHITECTURE BREAKDOWN
                </span>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {project.pipeline.map((stage, idx) => {
                    const isSelected = idx === selectedStageIdx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedStageIdx(idx)}
                        className={cn(
                          "border p-3 text-left transition-colors",
                          isSelected
                            ? "border-[#D97757] bg-[#1B1B19] text-[#F4F2EE]"
                            : "border-[#262624] bg-[#151514] text-[#9A9893] hover:border-[#4A4945] hover:text-[#F4F2EE]"
                        )}
                      >
                        <div className="font-mono text-[10px] tabular-nums text-[#D97757]">
                          {String(idx + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-1 font-mono text-[11px] font-medium text-[#F4F2EE]">
                          {stage.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {activeStage ? (
                  <div className="border border-[#262624] bg-[#151514] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#F4F2EE] uppercase">
                        {activeStage.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#D97757]">
                        {activeStage.tech}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#9A9893]">
                      {activeStage.detail}
                    </p>
                  </div>
                ) : null}
              </div>

              <ul className="list-disc space-y-2 border-t border-[#262624] pt-4 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757]">
                {project.tradeoffs.map((item) => (
                  <li key={item.decision}>
                    <span className="font-medium text-[#F4F2EE]">
                      {item.decision}:
                    </span>{" "}
                    {item.rationale}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Section Export                                                             */
/* -------------------------------------------------------------------------- */

export function FlagshipSection() {
  return (
    <section
      id="flagship"
      className="scroll-mt-20 bg-[#0E0E0E] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Section Header */}
        <div className="mb-12 border-t border-[#262624] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
            <span>02 / SELECTED FLAGSHIPS</span>
            <span>02 SYSTEMS · SHIPPED v1.0.0</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F2EE] sm:text-4xl">
            Flagship Engineering Systems
          </h2>
        </div>

        {/* Osmo-Style Stacking Sticky Deck */}
        <div className="space-y-8 md:space-y-12">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <FlagshipStickyCard
              key={project.id}
              project={project}
              stickyClass={
                idx === 0
                  ? "md:sticky md:top-20 z-10"
                  : "md:sticky md:top-32 z-20"
              }
            />
          ))}
        </div>

        {/* Details.so-Style Editorial Index Rows (03 & 04) */}
        <div id="systems" className="mt-24 scroll-mt-20 border-t border-[#262624] pt-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
            <span>03 / SYSTEMS INDEX</span>
            <span>02 PRODUCTION &amp; RESEARCH SYSTEMS</span>
          </div>

          <div className="divide-y divide-[#262624] border-y border-[#262624]">
            {SECONDARY_PROJECTS.map((project) => (
              <SecondaryIndexRow key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
