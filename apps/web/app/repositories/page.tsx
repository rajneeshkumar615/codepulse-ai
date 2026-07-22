"use client";

import { useEffect, useMemo, useState } from "react";

import RepositoryGrid from "@/components/repositories/RepositoryGrid";
import RepositorySearch from "@/components/repositories/RepositorySearch";
import RepositoryFilters from "@/components/repositories/RepositoryFilters";
import RepositoryActions from "@/components/repositories/RepositoryActions";
import RepositoryEmpty from "@/components/repositories/RepositoryEmpty";

import { apiGet } from "@/lib/api";

interface Repository {
  id: string;
  name: string;
  description?: string;
  language?: string;
  framework?: string;
  githubUrl?: string;
  stars?: number;
  score?: number;
  updatedAt?: string;
}

export default function RepositoriesPage() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");

  useEffect(() => {
    loadRepositories();
  }, []);

  async function loadRepositories() {
    try {
      setLoading(true);

      const data = await apiGet("/api/projects");

      let repos: Repository[] = [];

      if (Array.isArray(data)) {
        repos = data;
      } else if (Array.isArray(data?.projects)) {
        repos = data.projects;
      } else if (Array.isArray(data?.data)) {
        repos = data.data;
      }

      setRepositories(repos);
    } catch (error) {
      console.error("Failed to load repositories:", error);
      setRepositories([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredRepositories = useMemo(() => {
    return repositories.filter((repo) => {
      const matchesSearch =
        repo.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        repo.description
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesLanguage =
        language === "All" ||
        repo.language === language;

      return matchesSearch && matchesLanguage;
    });
  }, [repositories, search, language]);

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            Repositories
          </h1>

          <p className="mt-2 text-muted-foreground">
            Browse, search and manage imported repositories.
          </p>

        </div>

        <RepositoryActions
          onRefresh={loadRepositories}
        />

      </div>

      <div className="flex flex-col gap-4 lg:flex-row">

        <div className="flex-1">

          <RepositorySearch
            value={search}
            onChange={setSearch}
            total={filteredRepositories.length}
          />

        </div>

        <RepositoryFilters
          language={language}
          onLanguageChange={setLanguage}
        />

      </div>

      {loading ? (
        <RepositoryGrid
          repositories={[]}
          loading={true}
        />
      ) : filteredRepositories.length === 0 ? (
        <RepositoryEmpty />
      ) : (
        <RepositoryGrid
          repositories={filteredRepositories}
          loading={false}
        />
      )}

    </div>
  );
}