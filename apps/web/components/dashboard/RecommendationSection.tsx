"use client";

import RecommendationCard from "./RecommendationCard";

interface Recommendation {
  title: string;
  priority: string;
  impact: string;
  reason: string;
  description: string;
  expectedOutcome?: string;
  engineeringEffort?: string;
}

export default function RecommendationSection({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  if (!recommendations?.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">
        AI Recommendations
      </h2>

      {recommendations.map((recommendation, index) => (
        <RecommendationCard
          key={index}
          recommendation={recommendation}
        />
      ))}
    </section>
  );
}