"use client";

import { useEffect, useState } from "react";
import { apiGet, apiPost } from "@/lib/api";

export function useProjectAnalysis(projectId: string) {
  const [project, setProject] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [tree, setTree] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (!projectId) return;

    async function load() {
      try {
        const res = await apiGet(`/api/projects/${projectId}/analysis`);

        console.log("ANALYSIS RESPONSE", res);

        setProject(res.project);

        const current = res.current ?? res.analysis ?? {};

        setAnalysis({
          ...current,
          ...(current.aiReport ?? {}),
        });

        const historyRes = await apiGet(
          `/api/projects/${projectId}/analysis/history`
        );

        setHistory(historyRes.history);

        const treeRes = await apiGet(
          `/api/projects/${projectId}/tree`
        );

        setTree(treeRes.tree);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [projectId]);

  const handleAnalyzeAgain = async () => {
    try {
      setIsAnalyzing(true);

      await apiPost(`/api/projects/${projectId}/analyze`);

      const res = await apiGet(
        `/api/projects/${projectId}/analysis`
      );

      setProject(res.project);

      const current = res.current ?? res.analysis ?? {};

      setAnalysis({
        ...current,
        ...(current.aiReport ?? {}),
      });

      const historyRes = await apiGet(
        `/api/projects/${projectId}/analysis/history`
      );

      setHistory(historyRes.history);

      const treeRes = await apiGet(
        `/api/projects/${projectId}/tree`
      );

      setTree(treeRes.tree);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    project,
    analysis,
    history,
    tree,
    loading,
    isAnalyzing,
    handleAnalyzeAgain,
  };
}