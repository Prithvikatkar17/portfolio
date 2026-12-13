export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface ProfileMetadata {
  name: string;
  role: string;
  institution: string;
  location: string;
  summary: string;
  availability?: string;
  email: string;
  resumePath: string;
  links: {
    github: SocialLink;
    linkedin: SocialLink;
    leetcode?: SocialLink;
    x?: SocialLink;
    codeforces?: SocialLink;
  };
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "client" | "edge" | "service" | "storage" | "worker";
  tech: string;
  detail: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  protocol?: string;
}

export interface TradeoffItem {
  decision: string;
  rationale: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface FlagshipCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
  techStack: string[];
  keyTradeoffs: TradeoffItem[];
  metrics: MetricItem[];
  repoUrl?: string;
  liveUrl?: string;
}

export type ProjectStatus = "shipped" | "active" | "archived";

export type ProjectCategory =
  | "AI & Retrieval"
  | "Systems & Full-Stack"
  | "ML & Computer Vision";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
  status: ProjectStatus;
}

export interface DsaConsistencyStat {
  platform: string;
  metricLabel: string;
  value: string;
  note?: string;
  profileUrl?: string;
}

export interface FirstPrinciplesEntry {
  id: string;
  title: string;
  domain: string;
  summary: string;
  repoUrl?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  year: string;
  detail?: string;
  credentialUrl?: string;
}

export interface EngineeringLog {
  dsaStats: DsaConsistencyStat[];
  firstPrinciples: FirstPrinciplesEntry[];
  certifications: CertificationEntry[];
}
