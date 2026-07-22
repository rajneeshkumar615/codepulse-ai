"use client";

interface Recommendation {
  title: string;
  priority: string;
  impact: string;
  reason: string;
  description: string;
  expectedOutcome?: string;
  engineeringEffort?: string;
}

export default function RecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {recommendation.title}
        </h3>

        <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-semibold">
          {recommendation.priority}
        </span>
      </div>

      <p className="text-sm text-muted-foreground">
        {recommendation.description}
      </p>

      <div>
        <p className="font-medium">Reason</p>
        <p className="text-sm text-muted-foreground">
          {recommendation.reason}
        </p>
      </div>

      <div>
        <p className="font-medium">Impact</p>
        <p className="text-sm text-muted-foreground">
          {recommendation.impact}
        </p>
      </div>

      {recommendation.expectedOutcome && (
        <div>
          <p className="font-medium">Expected Outcome</p>
          <p className="text-sm text-muted-foreground">
            {recommendation.expectedOutcome}
          </p>
        </div>
      )}

      {recommendation.engineeringEffort && (
        <div>
          <p className="font-medium">Engineering Effort</p>
          <p className="text-sm text-muted-foreground">
            {recommendation.engineeringEffort}
          </p>
        </div>
      )}
    </div>
  );
}