import type { GraphEdge, GraphNode, HeroMetrics, NodeInsight } from "./HeroIntelligenceCanvas";

/**
 * DEMO / PLACEHOLDER DATA
 * ------------------------------------------------------------------
 * Everything in this file is fallback content only, used when the
 * page hasn't wired up a real backend yet. None of it is imported
 * by anything except HeroIntelligenceCanvas's default props, and it
 * carries no logic — just data — so swapping it out for a live feed
 * later means deleting this file and passing real props in.
 */

export const DEMO_NODES: GraphNode[] = [
  { id: "n0", x: 55, y: 90, z: 0.3, tier: "utility", importance: 0.2, status: "healthy" },
  { id: "n1", x: 90, y: 320, z: 0.35, tier: "utility", importance: 0.2, status: "healthy" },
  { id: "n2", x: 190, y: 150, z: 0.55, tier: "utility", importance: 0.3, status: "healthy" },
  { id: "n3", x: 170, y: 460, z: 0.35, tier: "utility", importance: 0.25, status: "healthy" },
  {
    id: "n4",
    x: 300,
    y: 250,
    z: 0.85,
    tier: "core",
    importance: 0.8,
    status: "healthy",
    label: "repository.service.ts",
    metadata: { label: "Complexity", value: 17 },
  },
  {
    id: "n5",
    x: 290,
    y: 420,
    z: 0.5,
    tier: "service",
    importance: 0.55,
    status: "warning",
    label: "github.service.ts",
    metadata: { label: "Fan-out", value: 9 },
  },
  { id: "n6", x: 410, y: 100, z: 0.5, tier: "utility", importance: 0.3, status: "healthy" },
  {
    id: "n7",
    x: 430,
    y: 290,
    z: 1,
    tier: "core",
    importance: 0.95,
    status: "critical",
    label: "auth.controller.ts",
    metadata: { label: "Risk score", value: 82 },
  },
  { id: "n8", x: 410, y: 500, z: 0.4, tier: "utility", importance: 0.25, status: "healthy" },
  {
    id: "n9",
    x: 540,
    y: 170,
    z: 0.75,
    tier: "service",
    importance: 0.7,
    status: "healthy",
    label: "analysis.engine.ts",
    metadata: { label: "Dependencies", value: 12 },
  },
  { id: "n10", x: 540, y: 390, z: 0.55, tier: "service", importance: 0.6, status: "warning" },
  { id: "n11", x: 650, y: 90, z: 0.35, tier: "utility", importance: 0.25, status: "healthy" },
  {
    id: "n12",
    x: 660,
    y: 270,
    z: 0.8,
    tier: "core",
    importance: 0.75,
    status: "healthy",
    label: "project.service.ts",
    metadata: { label: "Complexity", value: 11 },
  },
  { id: "n13", x: 650, y: 470, z: 0.35, tier: "utility", importance: 0.25, status: "healthy" },
  { id: "n14", x: 745, y: 190, z: 0.45, tier: "utility", importance: 0.3, status: "healthy" },
  { id: "n15", x: 745, y: 400, z: 0.4, tier: "utility", importance: 0.25, status: "healthy" },
];

export const DEMO_EDGES: GraphEdge[] = [
  { from: "n0", to: "n2", weight: 1 },
  { from: "n1", to: "n2", weight: 1 },
  { from: "n1", to: "n3", weight: 1 },
  { from: "n2", to: "n4", weight: 2 },
  { from: "n3", to: "n4", weight: 1 },
  { from: "n3", to: "n5", weight: 2 },
  { from: "n4", to: "n6", weight: 1 },
  { from: "n4", to: "n7", weight: 3 },
  { from: "n5", to: "n7", weight: 3 },
  { from: "n5", to: "n8", weight: 1 },
  { from: "n6", to: "n9", weight: 2 },
  { from: "n7", to: "n9", weight: 2 },
  { from: "n7", to: "n10", weight: 2 },
  { from: "n8", to: "n10", weight: 1 },
  { from: "n9", to: "n11", weight: 1 },
  { from: "n9", to: "n12", weight: 2 },
  { from: "n10", to: "n12", weight: 2 },
  { from: "n10", to: "n13", weight: 1 },
  { from: "n12", to: "n14", weight: 2 },
  { from: "n13", to: "n15", weight: 1 },
  { from: "n14", to: "n15", weight: 1 },
];

export const DEMO_METRICS: HeroMetrics = {
  repositories: 42,
  healthScore: 97,
  criticalRisks: 2,
};

export const DEMO_INSIGHTS: NodeInsight[] = [
  {
    nodeId: "n5",
    observation: "High coupling detected in github.service.ts.",
    impact: "Estimated impact: 14 dependent modules.",
    recommendation: "Extract synchronization logic into smaller services.",
  },
  {
    nodeId: "n7",
    observation: "auth.controller.ts has grown to handle 6 distinct responsibilities.",
    impact: "Estimated impact: slows onboarding for 3 downstream teams.",
    recommendation: "Split token validation from session management.",
  },
  {
    nodeId: "n9",
    observation: "analysis.engine.ts fan-in has doubled over the last 30 days.",
    impact: "Estimated impact: single point of failure for 9 modules.",
    recommendation: "Introduce an interface boundary before further growth.",
  },
];

export const DEMO_LOADING_STATS = {
  files: 218,
  imports: 642,
  services: 28,
};
