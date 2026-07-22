"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, SlidersHorizontal } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import RepositoryCard from "@/components/dashboard/RepositoryCard";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import EmptyRepositories from "@/components/dashboard/EmptyRepositories";

import { apiGet, apiPost, apiDelete } from "@/lib/api";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Project {
  id: string;
  name: string;
  description?: string;
  githubUrl: string;
  createdAt: string;
  status?: "healthy" | "warning" | "critical";
  score?: number;
}

type FilterPill = "all" | "healthy" | "warning" | "critical";
type SortOption = "newest" | "highest" | "lowest" | "alphabetical";

const FILTER_PILLS: { key: FilterPill; label: string }[] = [
  { key: "all", label: "All" },
  { key: "healthy", label: "Healthy" },
  { key: "warning", label: "Warning" },
  { key: "critical", label: "Critical" },
];

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: "newest", label: "Newest" },
  { key: "highest", label: "Highest Score" },
  { key: "lowest", label: "Lowest Score" },
  { key: "alphabetical", label: "Alphabetical" },
];

// Score -> health status
function scoreToStatus(score: number | undefined): "healthy" | "warning" | "critical" {
  if (score === undefined) return "warning";
  if (score >= 75) return "healthy";
  if (score >= 50) return "warning";
  return "critical";
}

export default function RepositoriesPage() {
  const router = useRouter();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<
  "" | "sync" | "analyze" | "delete"
>("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterPill>("all");
  const [sortOption, setSortOption] = useState<SortOption>("newest");
  const [sortOpen, setSortOpen] = useState(false);

  // -------------------------------------------------------------------------
  // Load projects (no per-project /analysis fetch — score stays unset
  // until the user explicitly Syncs or Analyzes a project)
  // -------------------------------------------------------------------------
  async function loadProjects() {
    setLoading(true);
    try {
      const res = await apiGet("/api/projects");
      const baseProjects = res?.projects ?? [];

      setProjects(
        baseProjects.map((project: Project) => ({
          ...project,
          score: undefined,
          status: "warning" as const,
        }))
      );
    } catch (error) {
      console.error("Failed to load projects", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  // -------------------------------------------------------------------------
  // Callbacks passed to RepositoryCard
  // -------------------------------------------------------------------------
  async function handleSync(projectId: string) {
    setActionLoading("sync");

    try {
      await apiPost(`/api/projects/${projectId}/sync`, {});

      await loadProjects();

    } catch (error) {
      console.error("Sync failed", error);
    } finally {
      setActionLoading("");
    }
  }

  async function handleAnalyze(projectId: string) {
    setActionLoading("analyze");
    try {
      // There is no `/analyze` endpoint — the backend runs analysis when `/tree` is called.
      await apiGet(`/api/projects/${projectId}/tree`);
      const analysisRes = await apiGet(`/api/projects/${projectId}/analysis`);
      const score = analysisRes?.analysis?.aiReport?.score;

      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId ? { ...p, score, status: scoreToStatus(score) } : p
        )
      );
    } catch (error) {
      console.error("Analyze failed", error);
    } finally {
      setActionLoading("");
    }
  }

  async function handleDelete(projectId: string) {
    try {
      setActionLoading("delete");

      console.log("Deleting:", projectId);

      const res = await apiDelete(`/api/projects/${projectId}`);

      console.log(res);

      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading("");
    }
  }

  function handleViewReport(projectId: string) {
  router.push(`/dashboard/projects/${projectId}`);
}
  // -------------------------------------------------------------------------
  // Search + filter + sort
  // -------------------------------------------------------------------------
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      result = result.filter((p) => {
        return (
          p.name?.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query) ||
          p.githubUrl?.toLowerCase().includes(query)
        );
      });
    }

    if (activeFilter !== "all") {
      result = result.filter((p) => p.status === activeFilter);
    }

    switch (sortOption) {
      case "newest":
        result.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "highest":
        result.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
        break;
      case "lowest":
        result.sort((a, b) => (a.score ?? 0) - (b.score ?? 0));
        break;
      case "alphabetical":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [projects, search, activeFilter, sortOption]);

  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.key === sortOption)?.label ?? "Newest";

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <div className="flex min-h-screen bg-[#0a0a0f] text-slate-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 px-6 py-8 md:px-10">
          <div className="mx-auto w-full max-w-[1400px]">
            {/* ---------------------------------------------------------- */}
            {/* Page Header */}
            {/* ---------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Repositories
                </h1>
                <p className="mt-2 text-sm text-slate-400 md:text-base">
                  Manage, analyze and monitor every connected GitHub repository.
                </p>
              </div>

              <button
                onClick={() => router.push("/dashboard/new")}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/30 transition-all hover:shadow-indigo-800/50 active:scale-[0.98]"
              >
                <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                Import Repository
              </button>
            </motion.div>

            {/* ---------------------------------------------------------- */}
            {/* Toolbar */}
            {/* ---------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl md:p-5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                {/* Search */}
                <div className="relative w-full md:max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search repositories..."
                    className="w-full rounded-xl border border-white/10 bg-black/30 py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/50 focus:bg-black/50"
                  />
                </div>

                {/* Filter pills + Sort */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-black/20 p-1">
                    {FILTER_PILLS.map((pill) => {
                      const isActive = activeFilter === pill.key;
                      return (
                        <button
                          key={pill.key}
                          onClick={() => setActiveFilter(pill.key)}
                          className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="repo-filter-pill"
                              className="absolute inset-0 rounded-lg bg-indigo-500/90"
                              transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            />
                          )}
                          <span className="relative z-10">{pill.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Sort dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setSortOpen((v) => !v)}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      {activeSortLabel}
                    </button>

                    <AnimatePresence>
                      {sortOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setSortOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#12121a] p-1 shadow-2xl shadow-black/50"
                          >
                            {SORT_OPTIONS.map((option) => (
                              <button
                                key={option.key}
                                onClick={() => {
                                  setSortOption(option.key);
                                  setSortOpen(false);
                                }}
                                className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                                  sortOption === option.key
                                    ? "bg-indigo-500/20 text-indigo-300"
                                    : "text-slate-300 hover:bg-white/5"
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ---------------------------------------------------------- */}
            {/* Main Grid */}
            {/* ---------------------------------------------------------- */}
            <div className="mt-8">
              {loading ? (
                <DashboardSkeleton />
              ) : filteredProjects.length === 0 ? (
                projects.length === 0 ? (
                  <EmptyRepositories />
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02] py-20 text-center"
                  >
                    <p className="text-sm text-slate-400">
                      No repositories match your search or filters.
                    </p>
                  </motion.div>
                )
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.06 },
                    },
                  }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filteredProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <RepositoryCard
                        project={project}
                        score={project.score}
                        actionLoading={actionLoading}
                        onSync={() => handleSync(project.id)}
                        onAnalyze={() => handleAnalyze(project.id)}
                        onDelete={() => handleDelete(project.id)}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}