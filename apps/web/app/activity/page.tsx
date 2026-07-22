"use client";

import { useEffect, useState } from "react";
import ActivityStats from "@/components/activity/ActivityStats";
import ActivityFilters from "@/components/activity/ActivityFilters";
import ActivityTimeline from "@/components/activity/ActivityTimeline";
import ActivityCard from "@/components/activity/ActivityCard";
import EmptyActivity from "@/components/activity/EmptyActivity";

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
}

export default function ActivityPage() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [repositories, setRepositories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActivity();
  }, []);

  async function loadActivity() {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      const projects = Array.isArray(data)
        ? data
        : Array.isArray(data?.projects)
        ? data.projects
        : Array.isArray(data?.data)
        ? data.data
        : [];

      setRepositories(projects);

      const mapped = projects.map((project: any) => ({
        id: project.id,
        title: `${project.name} analysed`,
        description:
          project.description ||
          "AI generated engineering intelligence report successfully.",
        time: project.updatedAt
          ? new Date(project.updatedAt).toLocaleString()
          : "Recently",
      }));

      setActivities(mapped);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="space-y-8 p-8">

      <div>
        <h1 className="text-4xl font-bold">
          Activity
        </h1>

        <p className="mt-2 text-muted-foreground">
          Track repository imports, AI analyses and engineering events.
        </p>
      </div>

      <ActivityStats
        repositories={repositories.length}
        analyses={activities.length}
        averageScore={
          repositories.length
            ? Math.round(
                repositories.reduce(
                  (sum, repo: any) => sum + (repo.score ?? 0),
                  0
                ) / repositories.length
              )
            : 0
        }
      />

      <ActivityFilters />

      <ActivityTimeline
        items={activities.map((a) => ({
          title: a.title,
          time: a.time,
        }))}
      />

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-3xl bg-muted"
            />
          ))}
        </div>
      ) : activities.length === 0 ? (
        <EmptyActivity />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              title={activity.title}
              description={activity.description}
              time={activity.time}
            />
          ))}
        </div>
      )}

    </main>
  );
}