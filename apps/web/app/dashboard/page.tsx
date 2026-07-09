"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatsCard from "@/components/StatsCard";
import ImportRepository from "@/components/ImportRepository";

import {
  apiGet,
  apiPost,
  apiDelete,
} from "@/lib/api";

interface Project {
  id: string;
  name: string;
  githubUrl?: string;
  description?: string;
}

interface Analysis {
  score?: number;
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  async function loadProjects() {
    try {
      const res = await apiGet("/api/projects");

      const list = res.projects || [];

      setProjects(list);

      // Load AI score for every project
      const map: Record<string, number> = {};

      for (const project of list) {
        try {
          const analysisRes = await apiGet(
            `/api/projects/${project.id}/analysis`
          );

          map[project.id] =
            analysisRes.analysis?.aiReport?.score || 0;
        } catch {
          map[project.id] = 0;
        }
      }

      setScores(map);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function syncProject(id: string) {
    try {
      await apiPost(`/api/projects/${id}/sync`, {});

      alert("Repository synced successfully!");

      loadProjects();
    } catch (err: any) {
      alert(err.message);
    }
  }

  async function analyzeProject(id: string) {
    try {
      await apiGet(`/api/projects/${id}/tree`);

      alert("Repository analyzed successfully!");

      loadProjects();
    } catch (err: any) {
      alert(err.message);
    }
  }

  async function deleteProject(id: string) {
    if (!confirm("Delete this repository?")) return;

    try {
      await apiDelete(`/api/projects/${id}`);

      alert("Repository deleted!");

      loadProjects();
    } catch (err: any) {
      alert(err.message);
    }
  }

  const averageScore =
    Object.values(scores).length > 0
      ? Math.round(
          Object.values(scores).reduce((a, b) => a + b, 0) /
            Object.values(scores).length
        )
      : 0;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1">
        <Topbar />

        <div className="p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <StatsCard
              title="Repositories"
              value={projects.length}
            />

            <StatsCard
              title="Average AI Score"
              value={`${averageScore}/100`}
            />

            <StatsCard
              title="AI Reports"
              value={Object.keys(scores).length}
            />
          </div>

          <div className="mt-8">
            <ImportRepository />
          </div>

          <div className="mt-8 rounded-xl border bg-white p-8">
            <h2 className="mb-5 text-xl font-semibold">
              Repository List
            </h2>

            {loading ? (
              <p>Loading...</p>
            ) : projects.length === 0 ? (
              <p className="text-gray-500">
                No repositories imported yet.
              </p>
            ) : (
              <div className="space-y-5">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold">
                          {project.name}
                        </h3>

                        <p className="mt-2 break-all text-sm text-gray-500">
                          {project.githubUrl}
                        </p>
                      </div>

                      <div className="rounded-lg bg-green-100 px-4 py-2">
                        <p className="text-xs text-gray-500">
                          AI Score
                        </p>

                        <p className="text-2xl font-bold text-green-700">
                          {scores[project.id] || "--"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        onClick={() => syncProject(project.id)}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                      >
                        Sync
                      </button>

                      <button
                        onClick={() => analyzeProject(project.id)}
                        className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                      >
                        Analyze
                      </button>

                      <Link
                        href={`/dashboard/projects/${project.id}`}
                      >
                        <button className="rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700">
                          View Report
                        </button>
                      </Link>

                      <button
                        onClick={() => deleteProject(project.id)}
                        className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}