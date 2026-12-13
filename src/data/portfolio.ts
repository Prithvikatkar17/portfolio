import type {
  EngineeringLog,
  FlagshipCaseStudy,
  ProfileMetadata,
  ProjectItem,
} from "@/types/portfolio";

export const profileMetadata: ProfileMetadata = {
  name: "Prithviraj Katkar",
  role: "Computer Engineering Undergrad — Systems, Full-Stack & AI/ML Engineering",
  institution: "PVGCOETM, Pune (SPPU 2024 Pattern, CGPA 8.1/10)",
  location: "Pune, India",
  summary:
    "Third-year B.E. Computer Engineering student at PVGCOETM, Pune (SPPU 2024 Pattern, CGPA 8.1/10), building local-first software, AST-aware code intelligence, and low-latency retrieval systems from first principles.",
  availability: "B.E. Computer Engineering (3rd Year)",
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
      "AST-aware AI codebase exploration and dual-mode architectural intelligence engine",
    problem:
      "Standard naive text-chunking RAG breaks across function boundaries and fails to capture structural dependencies in multi-language repositories.",
    architectureNodes: [
      {
        id: "ingestion",
        label: "Repository Ingestion",
        layer: "edge",
        tech: "Git / Local FS",
        detail:
          "Clones and filters source files across 8 programming languages, isolating indexable source trees from build artifacts and lockfiles.",
      },
      {
        id: "ast-chunker",
        label: "AST-Aware Chunker",
        layer: "worker",
        tech: "Tree-sitter",
        detail:
          "Parses concrete syntax trees to extract intact functions, classes, and structural boundaries instead of arbitrary token slices.",
      },
      {
        id: "embedding-index",
        label: "Code Embedding & Index",
        layer: "storage",
        tech: "Jina Embeddings v2 + FAISS",
        detail:
          "Generates 768-dimensional code-specialized embeddings (jinaai/jina-embeddings-v2-base-code) indexed in FAISS alongside SQLite metadata persistence.",
      },
      {
        id: "architecture-engine",
        label: "Dual-Mode Architecture Engine",
        layer: "service",
        tech: "FastAPI + Mermaid",
        detail:
          "Synthesizes structural dependency graphs and interactive system diagrams from parsed AST relationships.",
      },
      {
        id: "streaming-workspace",
        label: "Streaming Workspace",
        layer: "client",
        tech: "Next.js 16 + SSE",
        detail:
          "Delivers real-time Server-Sent Events token streaming into a high-contrast monochrome exploration interface.",
      },
    ],
    architectureEdges: [
      { from: "ingestion", to: "ast-chunker", protocol: "Source Tree" },
      { from: "ast-chunker", to: "embedding-index", protocol: "AST Nodes" },
      { from: "embedding-index", to: "architecture-engine", protocol: "Top-K + Graph" },
      { from: "architecture-engine", to: "streaming-workspace", protocol: "SSE" },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "FastAPI",
      "Tree-sitter",
      "Jina Embeddings (768d)",
      "FAISS",
      "SQLite",
      "SSE",
    ],
    keyTradeoffs: [
      {
        decision: "Tree-sitter AST chunking over fixed-window splitting",
        rationale:
          "Preserves syntactic scope across functions and classes, preventing broken context windows and reducing retrieval hallucination.",
      },
      {
        decision: "FAISS vector search paired with local SQLite state",
        rationale:
          "Delivers zero-cost, self-contained persistence and fast local retrieval without external managed vector database dependencies.",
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
      "Offline-first workspace and desktop environment engineered for zero-latency execution",
    problem:
      "Cloud-heavy productivity tools introduce network latency, mandatory subscriptions, and vendor lock-in for personal notes, tasks, and engineering workflows.",
    architectureNodes: [
      {
        id: "keyboard-ui",
        label: "Keyboard-First UI",
        layer: "client",
        tech: "Next.js 16 + shadcn/ui + dnd-kit",
        detail:
          "Monochrome workspace with global command shortcuts, drag-and-drop organization, and strict Zod schema validation.",
      },
      {
        id: "reactive-store",
        label: "Client State & Reactive Store",
        layer: "worker",
        tech: "Zustand + Dexie.js",
        detail:
          "Instant optimistic UI mutations backed by IndexedDB for sub-millisecond local reads and offline resilience.",
      },
      {
        id: "relational-persistence",
        label: "Relational Local Persistence",
        layer: "storage",
        tech: "SQLite + Drizzle ORM",
        detail:
          "Structured local database layer ensuring durable storage, type-safe queries, and deterministic migrations.",
      },
      {
        id: "desktop-runtime",
        label: "Desktop Runtime Packaging",
        layer: "service",
        tech: "Electron",
        detail:
          "Packaged as a standalone Windows desktop executable (ORBIT-Setup-1.0.0.exe) alongside web capability.",
      },
    ],
    architectureEdges: [
      { from: "keyboard-ui", to: "reactive-store", protocol: "Optimistic Actions" },
      { from: "reactive-store", to: "relational-persistence", protocol: "Drizzle / SQL" },
      { from: "relational-persistence", to: "desktop-runtime", protocol: "Electron IPC" },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Dexie.js",
      "SQLite",
      "Drizzle ORM",
      "Zustand",
      "Zod",
      "dnd-kit",
      "Electron",
    ],
    keyTradeoffs: [
      {
        decision: "Local-first IndexedDB / SQLite persistence over cloud-first sync",
        rationale:
          "Guarantees offline availability and instant interaction latency with zero mandatory server round-trips.",
      },
      {
        decision: "Strict Zod runtime validation at storage boundaries",
        rationale:
          "Keeps local schemas reliable and prevents silent corruption across desktop and web upgrades.",
      },
    ],
    metrics: [
      { label: "Release", value: "v1.0.0 Released" },
      { label: "Test Suite", value: "489 Passing Tests" },
      { label: "Targets", value: "Desktop + Web" },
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
      "Semantic caching gateway built with FastAPI and Redis Stack combining exact-hash lookup, dense vector similarity, and hybrid BM25 + vector retrieval to cut redundant LLM inference latency.",
    stack: [
      "FastAPI",
      "Redis Stack",
      "BM25",
      "SentenceTransformers",
      "Python",
    ],
    highlights: [
      "Exact-hash + dense vector similarity cache tiering",
      "Hybrid BM25 and dense retrieval fallback",
    ],
    status: "shipped",
  },
  {
    id: "attendly",
    title: "Attendly",
    category: "ML & Computer Vision",
    summary:
      "Multimodal student attendance system fusing facial embeddings (dlib) and speaker verification embeddings (Resemblyzer) with QR-code session enrollment.",
    stack: [
      "Python",
      "dlib",
      "Resemblyzer",
      "Streamlit",
      "Supabase",
      "PostgreSQL",
    ],
    highlights: [
      "Dual-biometric facial + speaker embedding verification",
      "QR-code session enrollment backed by Supabase PostgreSQL",
    ],
    repoUrl: "https://github.com/Prithvikatkar17/ai-attendance-system",
    status: "shipped",
  },
  {
    id: "rheo-kinetix",
    title: "Rheo / KinetiX",
    category: "ML & Computer Vision",
    summary:
      "Real-time push-up form and fatigue telemetry pipeline using kinematic feature engineering, XGBoost with SHAP explainability, and a binary FastAPI WebSocket bridge.",
    stack: [
      "Python",
      "XGBoost",
      "SHAP",
      "FastAPI",
      "WebSockets",
      "Computer Vision",
    ],
    highlights: [
      "Kinematic feature extraction with SHAP model explainability",
      "Low-overhead binary FastAPI WebSocket telemetry bridge",
    ],
    status: "active",
  },
  {
    id: "aarogya-click",
    title: "Aarogya Click",
    category: "Systems & Full-Stack",
    summary:
      'Multilingual symptom communication interface ("Tap. Show. Get Help.") supporting Marathi, Hindi, and English for accessible clinical triage.',
    stack: ["Web", "Multilingual UX", "Marathi / Hindi / English"],
    highlights: [
      "Zero-typing visual symptom selection for clinical triage",
      "Tri-lingual Marathi, Hindi, and English interface",
    ],
    status: "shipped",
  },
];

export const engineeringLog: EngineeringLog = {
  dsaStats: [
    {
      platform: "LeetCode",
      metricLabel: "Problems Solved",
      value: "200+",
      note: "Clean pointer, array, tree, and DP patterns without relying on HashMap shortcuts.",
      profileUrl: "https://leetcode.com/u/Prith_katkar",
    },
    {
      platform: "Java DSA Journey",
      metricLabel: "Structured Repository",
      value: "java-dsa-journey",
      note: "Pattern-indexed solutions in Prithvikatkar17/java-dsa-journey.",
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
      title: "B.E. Computer Engineering",
      issuer: "PVGCOETM, Pune (SPPU 2024 Pattern)",
      year: "CGPA 8.1/10",
      detail: "Third-year undergraduate coursework in systems, algorithms, and software engineering.",
    },
    {
      title: "5-Month AI & ML Certification",
      issuer: "Apna College Prime (Batch 1)",
      year: "Completed",
      detail: "Applied machine learning, model evaluation, and end-to-end Python workflows.",
    },
  ],
};
