"use client";

import RepositoryCard from "./RepositoryCard";
import RepositoryEmpty from "./RepositoryEmpty";

interface Repository {
  id: string;
  name: string;
  description?: string;
  githubUrl?: string;
  language?: string;
  stars?: number;
  forks?: number;
  updatedAt?: string;
}

interface RepositoryGridProps {
  repositories: Repository[];
  loading: boolean;
}

export default function RepositoryGrid({
  repositories,
  loading,
}: RepositoryGridProps) {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-2xl bg-muted"
          />
        ))}
      </div>
    );
  }

  if (!repositories.length) {
    return <RepositoryEmpty />;
  }

  const sortedProjects = [...repositories].sort(
    (a, b) =>
      (b.stars ?? 0) - (a.stars ?? 0)
  );

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Repository Workspace
          </h2>

          <p className="mt-1 text-muted-foreground">
            {sortedProjects.length} repositories available for AI analysis
          </p>
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 2xl:grid-cols-3">
        {sortedProjects.map((project) => (
          <RepositoryCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </>
  );
}