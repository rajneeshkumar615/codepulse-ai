export type ScoreStatus = "excellent" | "good" | "warning" | "critical";

export function getScoreStatus(score: number): ScoreStatus {
  if (score >= 90) return "excellent";
  if (score >= 70) return "good";
  if (score >= 50) return "warning";
  return "critical";
}

export function getScoreLabel(score: number): string {
  switch (getScoreStatus(score)) {
    case "excellent":
      return "Excellent";
    case "good":
      return "Good";
    case "warning":
      return "Needs Attention";
    case "critical":
      return "Critical";
  }
}

// hex values match the fixed CodePulse token system
const SCORE_COLORS: Record<ScoreStatus, { hex: string; text: string; bg: string; border: string; ring: string }> = {
  excellent: { hex: "#22C55E", text: "text-success", bg: "bg-success", border: "border-success", ring: "ring-success/30" },
  good: { hex: "#3B82F6", text: "text-info", bg: "bg-info", border: "border-info", ring: "ring-info/30" },
  warning: { hex: "#F97316", text: "text-warning", bg: "bg-warning", border: "border-warning", ring: "ring-warning/30" },
  critical: { hex: "#EF4444", text: "text-danger", bg: "bg-danger", border: "border-danger", ring: "ring-danger/30" },
};

export function getScoreColor(score: number) {
  return SCORE_COLORS[getScoreStatus(score)];
}

// fixed accent per intelligence-card type, independent of score
export const INTELLIGENCE_ACCENTS = {
  architecture: SCORE_COLORS.good, // blue -- structural/systemic
  performance: SCORE_COLORS.warning, // orange -- speed/energy
  security: SCORE_COLORS.critical, // red -- risk
  complexity: { hex: "#A855F7", text: "text-accent", bg: "bg-accent", border: "border-accent", ring: "ring-accent/30" }, // purple
} as const;
