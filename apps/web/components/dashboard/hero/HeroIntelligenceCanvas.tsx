"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  DEMO_EDGES,
  DEMO_INSIGHTS,
  DEMO_LOADING_STATS,
  DEMO_METRICS,
  DEMO_NODES,
} from "./HeroIntelligenceCanvas.defaults";

/**
 * HeroIntelligenceCanvas (v7)
 * ------------------------------------------------------------------
 * Same layout and visual language as v6 — this pass wires the graph,
 * the AI Insight panel, and node metadata into one synchronized
 * "live analysis" experience, and makes every input backend-ready.
 *
 * BACKEND INTEGRATION
 * ------------------------------------------------------------------
 *   <HeroIntelligenceCanvas
 *     repositoryName={repositoryName}
 *     metrics={metrics}
 *     nodes={nodes}
 *     edges={edges}
 *     insights={insights}
 *     loading={loading}
 *     status={status}
 *     lastAnalyzedLabel={lastAnalyzedLabel}
 *   />
 *
 * - Every data prop is optional. Omit any of them and the component
 *   falls back to demo content from ./HeroIntelligenceCanvas.defaults
 *   — none of that placeholder data or logic lives in this file.
 * - `loading={true}`, or `nodes` omitted/empty, shows the engineering
 *   analysis sequence instead of a blank hero.
 * - `insights` is a list of { nodeId, observation, impact,
 *   recommendation }. The component rotates through them, and the
 *   node each insight references is what gets highlighted — there is
 *   no separate "active node" concept to keep in sync by hand.
 */

export type NodeStatus = "healthy" | "warning" | "critical";
export type NodeTier = "core" | "service" | "utility";
export type RepoStatus = "healthy" | "warning" | "critical" | "unknown";

export interface NodeMetadata {
  label: string; // e.g. "Complexity", "Dependencies", "Risk score", "Fan-out"
  value: string | number;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  z: number; // 0 (back) – 1 (front) — drives opacity, size, and glow
  tier: NodeTier;
  importance: number; // 0–1
  status: NodeStatus;
  label?: string;
  metadata?: NodeMetadata;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number; // 1 (thin/faint) – 2 (normal) – 3 (clearly brighter + thicker)
}

export interface HeroMetrics {
  repositories: number;
  healthScore: number;
  criticalRisks: number;
}

export interface NodeInsight {
  nodeId: string; // the node this recommendation is about
  observation: string;
  impact: string;
  recommendation: string;
}

export interface HeroIntelligenceCanvasProps {
  repositoryName?: string;
  metrics?: HeroMetrics;
  nodes?: GraphNode[];
  edges?: GraphEdge[];
  insights?: NodeInsight[];
  loading?: boolean;
  status?: RepoStatus;
  /** Preformatted relative time, e.g. "2 min ago". No date math here — the backend owns formatting. */
  lastAnalyzedLabel?: string;
}

const STATUS_COLOR: Record<NodeStatus, string> = {
  healthy: "#34d399",
  warning: "#fbbf24",
  critical: "#fb7185",
};

const REPO_STATUS_META: Record<RepoStatus, { text: string; color: string; pulse: boolean }> = {
  healthy: { text: "Healthy", color: STATUS_COLOR.healthy, pulse: true },
  warning: { text: "Warning", color: STATUS_COLOR.warning, pulse: true },
  critical: { text: "Critical", color: STATUS_COLOR.critical, pulse: true },
  unknown: { text: "Unknown", color: "#6b7280", pulse: false },
};

const TIER_RADIUS: Record<NodeTier, number> = {
  core: 10,
  service: 6,
  utility: 3.5,
};

// Weight 1: very thin, very faint. Weight 2: normal. Weight 3: clearly brighter + thicker.
const EDGE_WIDTH: Record<number, number> = { 1: 0.5, 2: 1.4, 3: 2.8 };
const EDGE_WEIGHT_OPACITY_BONUS: Record<number, number> = { 1: -0.02, 2: 0.04, 3: 0.22 };

const ACCENT = "#818cf8"; // single accent — used only for live/active/parallax cues

function curvedPath(from: GraphNode, to: GraphNode): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = Math.min(len * 0.18, 30);
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * bow;
  const cy = my + ny * bow;
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);
  return reduced;
}

function healthStatus(score: number): { text: string; color: string } {
  if (score >= 90) return { text: "Excellent", color: STATUS_COLOR.healthy };
  if (score >= 75) return { text: "Good", color: STATUS_COLOR.healthy };
  if (score >= 50) return { text: "Needs attention", color: STATUS_COLOR.warning };
  return { text: "Critical", color: STATUS_COLOR.critical };
}

function riskStatus(count: number): { text: string; color: string } {
  if (count === 0) return { text: "All clear", color: STATUS_COLOR.healthy };
  if (count <= 2) return { text: "Needs attention", color: STATUS_COLOR.warning };
  return { text: "Immediate action", color: STATUS_COLOR.critical };
}

function inferRepoStatus(metrics: HeroMetrics): RepoStatus {
  if (metrics.criticalRisks === 0) return "healthy";
  if (metrics.criticalRisks <= 2) return "warning";
  return "critical";
}

// ---- Loading state -- an engineering analysis sequence, not generic shimmer ----
const LOADING_STEPS: { label: string; done: boolean }[] = [
  { label: "Parsing source files", done: true },
  { label: "Building dependency graph", done: true },
  { label: "Running AI architecture analysis", done: false },
];

function LoadingPanel({ stats }: { stats: { files: number; imports: number; services: number } }) {
  return (
    <div className="flex min-h-[inherit] flex-col justify-center gap-6 p-6 sm:p-8">
      <div>
        <p className="text-sm font-medium text-white/80">Analyzing repository…</p>
        <div className="mt-3 space-y-1.5">
          {LOADING_STEPS.map((step) => (
            <div key={step.label} className="flex items-center gap-2 text-xs">
              <span className={step.done ? "text-emerald-400" : "text-white/30"}>{step.done ? "✓" : "○"}</span>
              <span className={step.done ? "text-white/60" : "text-white/40"}>{step.label}</span>
              {!step.done && <span className="h-1 w-1 animate-pulse rounded-full bg-white/40" />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {[
          { label: "Files", value: stats.files },
          { label: "Imports", value: stats.imports },
          { label: "Services", value: stats.services },
        ].map((stat) => (
          <div key={stat.label} className="w-28 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
            <p className="text-[10px] leading-none text-white/45">{stat.label}</p>
            <p className="mt-1.5 text-sm font-medium leading-none text-white/80">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 opacity-80 sm:grid-cols-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-16 animate-pulse rounded-lg border border-white/5 bg-white/[0.02]"
            style={{ animationDelay: `${(i % 6) * 120}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HeroIntelligenceCanvas({
  repositoryName = "CodePulse AI",
  metrics = DEMO_METRICS,
  nodes = DEMO_NODES,
  edges = DEMO_EDGES,
  insights = DEMO_INSIGHTS,
  loading = false,
  status,
  lastAnalyzedLabel = "2 min ago",
}: HeroIntelligenceCanvasProps) {
  const reducedMotion = usePrefersReducedMotion();
  const isLoading = loading || nodes.length === 0;

  const nodeById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const getNode = (id: string): GraphNode | undefined => nodeById.get(id);

  const sortedNodes = useMemo(() => [...nodes].sort((a, b) => a.z - b.z), [nodes]);

  const pulseDelays = useMemo(() => {
    const map = new Map<string, number>();
    nodes.forEach((n, i) => map.set(n.id, (i % 7) * 0.4));
    return map;
  }, [nodes]);

  const edgePaths = useMemo(
    () =>
      edges
        .map((edge) => {
          const from = getNode(edge.from);
          const to = getNode(edge.to);
          if (!from || !to) return null;
          const depth = (from.z + to.z) / 2;
          return {
            key: `${edge.from}-${edge.to}`,
            from: edge.from,
            to: edge.to,
            d: curvedPath(from, to),
            baseOpacity: Math.max(0.03, 0.06 + depth * 0.14 + (EDGE_WEIGHT_OPACITY_BONUS[edge.weight] ?? 0)),
            width: EDGE_WIDTH[edge.weight] ?? 1,
          };
        })
        .filter((e): e is NonNullable<typeof e> => e !== null),
    [nodes, edges]
  );

  // AI Insight + active node are one and the same rotation — the node an insight
  // references is always the node that lights up. Nothing to keep in sync by hand.
  const [activeInsightIndex, setActiveInsightIndex] = useState(0);
  useEffect(() => {
    if (insights.length <= 1) return;
    let index = activeInsightIndex;
    let timeoutId: ReturnType<typeof setTimeout>;
    const tick = () => {
      const delay = 6000 + Math.random() * 2000;
      timeoutId = setTimeout(() => {
        index = (index + 1) % insights.length;
        setActiveInsightIndex(index);
        tick();
      }, delay);
    };
    tick();
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insights.length]);

  const activeInsight = insights.length > 0 ? insights[activeInsightIndex % insights.length] : undefined;
  const activeNodeId = activeInsight?.nodeId ?? null;
  const activeNode = activeNodeId ? getNode(activeNodeId) : undefined;

  // Flow lights originate from whichever edges touch the active node.
  const activeEdges = useMemo(
    () => edgePaths.filter((e) => e.from === activeNodeId || e.to === activeNodeId),
    [edgePaths, activeNodeId]
  );

  // Mouse parallax + nearest-node hover glow + connected-edge brighten.
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 });
  const translateX = useTransform(springX, (v) => v * 8);
  const translateY = useTransform(springY, (v) => v * 6);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (!reducedMotion) {
      rawX.set((e.clientX - rect.left) / rect.width - 0.5);
      rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
    const px = ((e.clientX - rect.left) / rect.width) * 800;
    const py = ((e.clientY - rect.top) / rect.height) * 560;
    let nearestId: string | null = null;
    let minDist = Infinity;
    for (const n of nodes) {
      const dist = (n.x - px) ** 2 + (n.y - py) ** 2;
      if (dist < minDist) {
        minDist = dist;
        nearestId = n.id;
      }
    }
    setHoveredNodeId(minDist < 55 * 55 ? nearestId : null);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
    setHoveredNodeId(null);
  }

  const health = healthStatus(metrics.healthScore);
  const risk = riskStatus(metrics.criticalRisks);
  const repoStatus = REPO_STATUS_META[status ?? inferRepoStatus(metrics)];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 sm:min-h-[480px] lg:min-h-[560px]"
    >
      {/* Soft radial light behind the graph */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(900px circle at 30% 25%, rgba(99,102,241,0.14), transparent 70%)" }}
        animate={reducedMotion ? undefined : { opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {isLoading ? (
        <LoadingPanel stats={DEMO_LOADING_STATS} />
      ) : (
        <>
          {/* Full-bleed graph — subtle breathing camera on the whole group */}
          <svg
            viewBox="0 0 800 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Repository dependency graph showing module tiers, coupling strength, and the module currently being analyzed"
          >
            <defs>
              <pattern id="hic-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              </pattern>
            </defs>

            <rect x="0" y="0" width="800" height="560" fill="url(#hic-grid)" />

            <motion.g
              style={{ x: translateX, y: translateY }}
              animate={reducedMotion ? undefined : { scale: [1, 1.015, 1] }}
              transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Edges */}
              <g>
                {edgePaths.map((edge) => {
                  const touchesHover = edge.from === hoveredNodeId || edge.to === hoveredNodeId;
                  const touchesActive = edge.from === activeNodeId || edge.to === activeNodeId;
                  const opacity = edge.baseOpacity + (touchesHover ? 0.14 : 0) + (touchesActive ? 0.16 : 0);
                  return (
                    <path
                      key={edge.key}
                      d={edge.d}
                      fill="none"
                      stroke={touchesActive ? ACCENT : "rgba(255,255,255,1)"}
                      strokeOpacity={opacity}
                      strokeWidth={edge.width}
                    />
                  );
                })}
              </g>

              {/* Flow lights — only along edges touching the currently active node */}
              {!reducedMotion && (
                <g>
                  {activeEdges.map((edge, i) => {
                    const pathId = `flow-${activeNodeId}-${edge.key}`;
                    return (
                      <g key={pathId}>
                        <path id={pathId} d={edge.d} fill="none" stroke="none" />
                        <circle r={2.2} fill="#a5b4fc">
                          <animateMotion dur={`${2.6 + i * 0.3}s`} repeatCount="indefinite" begin={`${i * 0.3}s`}>
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Nodes — depth via opacity, size, and glow, all aggressively z-driven */}
              <g>
                {sortedNodes.map((node) => {
                  const color = STATUS_COLOR[node.status];
                  const isActive = node.id === activeNodeId;
                  const radius = TIER_RADIUS[node.tier] * (0.65 + node.z * 0.45);
                  const depthOpacity = 0.3 + node.z * 0.7;
                  const isHovered = node.id === hoveredNodeId;
                  const glowRadius = radius + 3 + node.importance * 6 + (isHovered ? 2 : 0) + (isActive ? 3 : 0);
                  const glowOpacity =
                    (0.05 + node.importance * 0.2) * (0.4 + node.z * 0.6) + (isHovered ? 0.15 : 0) + (isActive ? 0.18 : 0);
                  const hideLabel = node.tier === "utility";

                  return (
                    <g key={node.id} opacity={depthOpacity}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={glowRadius}
                        fill={isActive ? ACCENT : color}
                        opacity={glowOpacity}
                      />

                      {reducedMotion ? (
                        <circle cx={node.x} cy={node.y} r={radius} fill="none" stroke={color} strokeWidth={1} opacity={0.35} />
                      ) : (
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          r={radius}
                          fill="none"
                          stroke={color}
                          strokeWidth={1}
                          initial={{ opacity: 0.5, scale: 1 }}
                          animate={{ opacity: [0.5, 0, 0.5], scale: [1, 2, 1] }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: pulseDelays.get(node.id) ?? 0,
                          }}
                          style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                        />
                      )}

                      <circle cx={node.x} cy={node.y} r={radius} fill={color} />

                      {node.label && (
                        <text
                          x={node.x}
                          y={node.y - radius - 8}
                          textAnchor="middle"
                          fontSize="11"
                          fill="rgba(255,255,255,0.7)"
                          className={hideLabel ? "hidden md:block" : undefined}
                        >
                          {node.label}
                        </text>
                      )}

                      {node.label && node.metadata && (
                        <text
                          x={node.x}
                          y={node.y - radius - 20}
                          textAnchor="middle"
                          fontSize="9"
                          fill="rgba(255,255,255,0.38)"
                          className={hideLabel ? "hidden md:block" : undefined}
                        >
                          {node.metadata.label} {node.metadata.value}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Active node ring + "currently analyzing" badge — fades between nodes */}
              <AnimatePresence>
                {activeNode && (
                  <motion.g
                    key={activeNode.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  >
                    {reducedMotion ? (
                      <circle
                        cx={activeNode.x}
                        cy={activeNode.y}
                        r={TIER_RADIUS[activeNode.tier] + 7}
                        fill="none"
                        stroke={ACCENT}
                        strokeWidth={1}
                        opacity={0.5}
                      />
                    ) : (
                      <motion.circle
                        cx={activeNode.x}
                        cy={activeNode.y}
                        r={TIER_RADIUS[activeNode.tier] + 6}
                        fill="none"
                        stroke={ACCENT}
                        strokeWidth={1}
                        animate={{ opacity: [0.6, 0.15, 0.6], scale: [1, 1.25, 1] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        style={{ transformOrigin: `${activeNode.x}px ${activeNode.y}px` }}
                      />
                    )}
                    <text
                      x={activeNode.x}
                      y={activeNode.y + TIER_RADIUS[activeNode.tier] + 18}
                      textAnchor="middle"
                      fontSize="10"
                      fill={ACCENT}
                      opacity={0.85}
                    >
                      Currently analyzing
                    </text>
                  </motion.g>
                )}
              </AnimatePresence>
            </motion.g>
          </svg>

          {/* Vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)" }}
          />
        </>
      )}

      {/* Overlay content */}
      <div className="relative z-10 flex min-h-[inherit] flex-col justify-between p-5 sm:p-6 lg:p-8">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <h2
            className="text-sm font-medium tracking-wide text-white/85"
            style={{ textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}
          >
            Architecture Intelligence
          </h2>

          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-disabled="true"
                className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-left backdrop-blur-sm"
              >
                <p className="text-[10px] leading-none text-white/40">Repository</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs font-medium leading-none text-white/85">
                  {repositoryName}
                  <span className="text-white/40">▾</span>
                </p>
              </button>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  {repoStatus.pulse && (
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${
                        reducedMotion ? "" : "animate-ping"
                      }`}
                      style={{ backgroundColor: repoStatus.color }}
                    />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: repoStatus.color }} />
                </span>
                <span className="text-xs font-medium text-white/70">{repoStatus.text}</span>
              </div>
            </div>

            <p className="pr-1 text-[10px] text-white/35">Last analysis · {lastAnalyzedLabel}</p>
          </div>
        </div>

        {/* KPI row — richer status context per card */}
        <div className="flex flex-wrap gap-3">
          <div className="rounded-lg border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-white/55">Repositories</p>
            <p className="text-lg font-medium text-white/90">{metrics.repositories}</p>
            <p className="mt-1 text-[10px] text-white/50">+2 this week</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-white/55">Health score</p>
            <p className="text-lg font-medium text-white/90">{metrics.healthScore}</p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: health.color }} />
              <span className="text-[10px] text-white/50">{health.text}</span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-white/55">Critical risks</p>
            <p className="text-lg font-medium text-white/90">{metrics.criticalRisks}</p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: risk.color }} />
              <span className="text-[10px] text-white/50">{risk.text}</span>
            </div>
          </div>
        </div>

        {/* AI Insight — always in lockstep with the active node, opacity fade only */}
        <div className="max-w-md rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
          <p className="mb-1 text-xs font-medium text-white/85">AI Insight</p>
          <AnimatePresence mode="wait">
            {activeInsight && (
              <motion.div
                key={activeInsight.nodeId}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeInOut" }}
              >
                <p className="text-xs leading-relaxed text-white/60">{activeInsight.observation}</p>
                <p className="text-xs leading-relaxed text-white/60">{activeInsight.impact}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  <span className="font-medium text-white/80">Recommendation: </span>
                  {activeInsight.recommendation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
