import type {
  EngineeringLog,
  FlagshipCaseStudy,
  ProfileMetadata,
  ProjectItem,
} from "@/types/portfolio";

export const profileMetadata: ProfileMetadata = {
  name: "Prithviraj Katkar",
  role: "Computer Engineering Undergraduate (B.E., 2024–2028) — AI/ML Systems, Local-First Desktop Apps & Developer Tools",
  institution: "PVGCOETM, Pune (SPPU)",
  location: "Pune, India",
  summary:
    "Computer Engineering undergraduate (B.E., 2024–2028) at PVGCOETM, Pune (SPPU, CGPA 8.1/10) — building AI/ML systems, local-first desktop apps, and developer tools from first principles.",
  availability: "B.E. Computer Engineering (2024–2028)",
  // Email placeholder — edit if needed
  email: "prithvikatkar6517@gmail.com",
  resumePath: "/resume.pdf",
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/Prithvikatkar17",
      handle: "@Prithvikatkar17",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pruthviraj-katkar-1bbb84377",
      handle: "pruthviraj-katkar",
    },
    leetcode: {
      label: "LeetCode",
      href: "https://leetcode.com/u/Prith_katkar",
      handle: "Prith_katkar",
    },
  },
};

export const flagshipCaseStudies: FlagshipCaseStudy[] = [
  {
    slug: "drishti",
    title: 'DRISHTI (दृष्टि) — "See Beyond the Code"',
    tagline:
      "AI-powered GitHub codebase exploration platform for structural understanding of repositories",
    problem:
      "Naive text-chunking RAG breaks across function boundaries and misses structural dependencies across multi-language repositories.",
    architectureNodes: [
      {
        id: "github-repo",
        label: "GitHub Repo",
        layer: "edge",
        tech: "Git / Local FS",
        detail:
          "Clones and filters source files across 8 programming languages, isolating indexable source trees from build artifacts.",
      },
      {
        id: "ast-chunker",
        label: "Tree-sitter AST Chunker",
        layer: "worker",
        tech: "Tree-sitter",
        detail:
          "Parses concrete syntax trees across 8 languages to extract intact functions, classes, and structural boundaries.",
      },
      {
        id: "jina-embeddings",
        label: "Jina 768-d Embeddings",
        layer: "service",
        tech: "jina-embeddings-v2-base-code",
        detail:
          "Generates 768-dimensional code-specialized embeddings preserving semantic and syntactic structure.",
      },
      {
        id: "sqlite-faiss",
        label: "SQLite + FAISS",
        layer: "storage",
        tech: "FAISS + SQLite",
        detail:
          "Indexes code vectors inside a self-contained SQLite-backed FAISS vector store with metadata persistence.",
      },
      {
        id: "diagram-sse",
        label: "Dual-Mode Diagram Engine & SSE Stream",
        layer: "client",
        tech: "FastAPI + Mermaid + SSE",
        detail:
          "Serves system, offline deterministic AST dependency, and sequence diagrams alongside live SSE token streaming.",
      },
    ],
    architectureEdges: [
      { from: "github-repo", to: "ast-chunker", protocol: "Source Tree" },
      { from: "ast-chunker", to: "jina-embeddings", protocol: "AST Nodes" },
      { from: "jina-embeddings", to: "sqlite-faiss", protocol: "768-d Vectors" },
      { from: "sqlite-faiss", to: "diagram-sse", protocol: "Top-K + Graph" },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "FastAPI",
      "Tree-sitter",
      "FAISS",
      "SQLite",
    ],
    keyTradeoffs: [
      {
        decision: "Tree-sitter AST chunking over fixed-window splitting",
        rationale:
          "Preserves syntactic scope across functions and classes, preventing broken context windows and reducing retrieval hallucination.",
      },
      {
        decision: "SQLite-backed FAISS vector store over managed vector DBs",
        rationale:
          "Delivers zero-cost, self-contained persistence and fast local retrieval without external infrastructure dependencies.",
      },
    ],
    metrics: [
      { label: "Release", value: "v1.0.0 Released" },
      { label: "Backend Verification", value: "218 Passing Tests" },
      { label: "Parser Coverage", value: "8 Languages" },
    ],
    repoUrl: "https://github.com/Prithvikatkar17",
  },
  {
    slug: "orbit",
    title: "ORBIT — Local-First Personal Workspace",
    tagline:
      "Privacy-focused Windows desktop workspace for tasks, habits, calendar events, reminders, expenses, and notes — 100% offline with zero cloud lock-in",
    problem:
      "Cloud-heavy productivity tools introduce network latency, mandatory subscriptions, and vendor lock-in for personal workflows.",
    architectureNodes: [
      {
        id: "electron-ui",
        label: "Electron + Next.js 16 UI",
        layer: "client",
        tech: "Electron + Next.js 16",
        detail:
          "Keyboard-first workspace packaged as ORBIT-Setup-1.0.0.exe (Windows NSIS installer) alongside web build capability.",
      },
      {
        id: "state-validation",
        label: "Zustand + Zod Layer",
        layer: "worker",
        tech: "Zustand + Zod",
        detail:
          "Optimistic state transitions guarded by strict runtime Zod schema validation at every storage boundary.",
      },
      {
        id: "dexie-indexeddb",
        label: "Dexie.js (IndexedDB)",
        layer: "service",
        tech: "Dexie.js",
        detail:
          "Instant reactive local cache powering sub-millisecond offline reads and zero-latency mutations across all modules.",
      },
      {
        id: "sqlite-wal",
        label: "SQLite WAL Vault",
        layer: "storage",
        tech: "SQLite WAL + Drizzle ORM",
        detail:
          "Durable Write-Ahead Logging relational vault managed via Drizzle ORM for crash-safe persistence and deterministic migrations.",
      },
    ],
    architectureEdges: [
      { from: "electron-ui", to: "state-validation", protocol: "User Actions" },
      { from: "state-validation", to: "dexie-indexeddb", protocol: "Validated Write" },
      { from: "dexie-indexeddb", to: "sqlite-wal", protocol: "IPC Sync" },
    ],
    techStack: [
      "Electron",
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Dexie.js",
      "SQLite WAL",
      "Drizzle ORM",
      "Zustand",
      "Zod",
    ],
    keyTradeoffs: [
      {
        decision: "Dual persistence (Dexie.js IndexedDB + SQLite WAL vault)",
        rationale:
          "Combines reactive zero-latency UI updates with durable, crash-safe relational storage inside Electron.",
      },
      {
        decision: "100% offline local-first architecture with Zod validation",
        rationale:
          "Eliminates cloud lock-in and network round-trips while keeping local schemas safe across upgrades.",
      },
    ],
    metrics: [
      { label: "Release", value: "v1.0.0 Released" },
      { label: "Test Suite", value: "489 Passing Tests" },
      { label: "Installer", value: "ORBIT-Setup-1.0.0.exe" },
    ],
    repoUrl: "https://github.com/Prithvikatkar17/orbit",
  },
];

export const projectItems: ProjectItem[] = [
  {
    id: "rag-cache-gateway",
    title: "RAG Cache Gateway",
    category: "AI & Retrieval",
    summary:
      "Semantic caching gateway for Retrieval-Augmented Generation pipelines to serve repeated semantic queries and slash LLM inference latency.",
    stack: [
      "FastAPI",
      "Redis Stack",
      "Python",
      "Sentence-Transformers",
      "Locust",
    ],
    highlights: [
      "Multi-layer exact + semantic caching (0.90 cosine similarity threshold, 300s TTL) powered by Redis Stack and all-MiniLM-L6-v2 (384-dim float32 embeddings).",
      "Hybrid retrieval fusing BM25 and vector KNN via Reciprocal Rank Fusion (RRF, k=60).",
      "Async non-blocking embedding execution (asyncio.to_thread) and load-tested with Locust.",
    ],
    status: "shipped",
  },
  {
    id: "attendly",
    title: "Attendly",
    category: "ML & Computer Vision",
    summary:
      "Dual-biometric student attendance verification system deployed on Streamlit Community Cloud.",
    stack: [
      "Python",
      "dlib",
      "Resemblyzer",
      "Supabase (PostgreSQL)",
      "Streamlit",
    ],
    highlights: [
      "Combines facial embeddings (dlib) and speaker voice embeddings (Resemblyzer) for two-factor biometric verification.",
      "Persistent student registry and attendance logs backed by Supabase (PostgreSQL).",
    ],
    repoUrl: "https://github.com/Prithvikatkar17/ai-attendance-system",
    status: "shipped",
  },
];

export const engineeringLog: EngineeringLog = {
  dsaStats: [
    {
      platform: "LeetCode",
      metricLabel: "Problems Solved",
      value: "200+",
      note: "Prith_katkar · Java DSA Journey — clean pointer, array, tree, and dynamic programming patterns.",
      profileUrl: "https://leetcode.com/u/Prith_katkar",
    },
    {
      platform: "Java DSA Journey",
      metricLabel: "Structured Repository",
      value: "java-dsa-journey",
      note: "Pattern-indexed Java solutions in Prithvikatkar17/java-dsa-journey.",
      profileUrl: "https://github.com/Prithvikatkar17/java-dsa-journey",
    },
  ],
  firstPrinciples: [
    {
      id: "zero-to-hero",
      title: "Backpropagation & Autograd from Scratch",
      domain: "PyTorch / First-Principles AI",
      summary:
        "Implemented scalar and tensor-level neural network backpropagation from scratch following Andrej Karpathy's Neural Networks: Zero to Hero.",
    },
    {
      id: "rl-fundamentals",
      title: "Reinforcement Learning & State Space Models",
      domain: "RL / Sequence Modeling",
      summary:
        "Built MDP, Q-Learning, and SARSA agents in Gymnasium alongside a technical seminar on Mamba & State Space Models.",
    },
  ],
  certifications: [
    {
      title: "B.E. Computer Engineering (2024–2028)",
      issuer: "PVGCOETM, Pune (SPPU)",
      year: "CGPA 8.1/10",
      detail: "Undergraduate coursework in systems, algorithms, and software engineering.",
    },
    {
      title: "5-Month AI & ML Certification",
      issuer: "Apna College Prime (Batch 1)",
      year: "Completed",
      detail: "Applied machine learning, model evaluation, and end-to-end Python workflows.",
    },
  ],
};
