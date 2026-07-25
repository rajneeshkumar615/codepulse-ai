"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { HeroIntelligenceCanvas } from "@/components/dashboard/hero";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

import KpiGrid from "@/components/dashboard/KpiGrid";
import QuickActions from "@/components/dashboard/QuickActions";
import RepositoryCard from "@/components/dashboard/RepositoryCard";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import EmptyRepositories from "@/components/dashboard/EmptyRepositories";
import RecentActivity from "@/components/dashboard/RecentActivity";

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
  updatedAt?: string;
}

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "analysis" | "sync" | "repository";
}


export default function DashboardPage() {

  const [projects, setProjects] = useState<Project[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);



const [actionLoading, setActionLoading] = useState<
  Record<string, "sync" | "analyze" | "delete" | "">
>({});











  


  async function loadProjects() {
    try {
      setLoading(true);

      const res = await apiGet("/api/projects");

      const list = Array.isArray(res?.projects)
        ? res.projects
        : Array.isArray(res)
        ? res
        : [];

      setProjects(list);

      const scoreMap: Record<string, number> = {};
      const recent: ActivityItem[] = [];

      await Promise.all(
        list.map(async (project: any) => {
          try {
            const analysis = await apiGet(
              `/api/projects/${project.id}/analysis`
            );

            console.log("Analysis Response:");
            console.log(JSON.stringify(analysis, null, 2));

            const current = analysis.current;
const report = current?.aiReport;

            const score = report?.score ?? 0;

            console.log("Calculated Score:", score);

            scoreMap[project.id] = score;

            recent.push({
              id: project.id,
              title: `${project.name} analysed`,
              description:
                report?.summary ??
                "Engineering report generated.",
              time: project.updatedAt
                ? new Date(project.updatedAt).toLocaleString()
                : "Recently",
              type: "analysis",
            });
          } catch (err) {
            console.error(`Analysis failed for ${project.name}:`, err);
            scoreMap[project.id] = 0;
          }
        })
      );

      console.log("Score Map:", scoreMap);

      setScores(scoreMap);

      setActivities(
        recent.sort(
          (a, b) =>
            new Date(b.time).getTime() -
            new Date(a.time).getTime()
        )
      );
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

    setActionLoading((prev) => ({
      ...prev,
      [id]: "sync",
    }));

    try {

      await apiPost(`/api/projects/${id}/sync`, {});

      alert("Repository synced successfully!");

      await loadProjects();


    } catch (err: any) {

      alert(err.message);

    } finally {

      setActionLoading((prev) => ({
        ...prev,
        [id]: "",
      }));

    }

  }




  async function analyzeProject(id: string) {
    setActionLoading((prev) => ({
      ...prev,
      [id]: "analyze",
    }));

    try {
      await apiPost(`/api/projects/${id}/analyze`);

      alert("Repository analyzed successfully!");

      await loadProjects();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setActionLoading((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  }





  async function deleteProject(id: string) {

    if (!confirm("Delete this repository?")) return;

    setActionLoading((prev) => ({
      ...prev,
      [id]: "delete",
    }));

    try {

      await apiDelete(`/api/projects/${id}`);

      alert("Repository deleted!");

      await loadProjects();


    } catch (err: any) {

      alert(err.message);

    } finally {

      setActionLoading((prev) => ({
        ...prev,
        [id]: "",
      }));

    }

  }




  const averageScore =
    Object.values(scores).length > 0
      ? Math.round(
          Object.values(scores).reduce(
            (a, b) => a + b,
            0
          ) / Object.values(scores).length
        )
      : 0;




  return (

    <div className="flex min-h-screen bg-background text-foreground">

      <Sidebar />


      <main className="flex-1 min-w-0">

        <Topbar />


        <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">


          <HeroIntelligenceCanvas

            repositoryName={
              projects.length > 0
                ? projects[0].name
                : "CodePulse AI"
            }

            metrics={{

              repositories: projects.length,

              healthScore: averageScore,

              criticalRisks: Math.max(
                0,
                Object.keys(scores).filter(
                  (id) => (scores[id] ?? 0) < 60
                ).length
              ),

            }}

            loading={loading}

            lastAnalyzedLabel={
              projects.length
                ? `${projects.length} repositories analysed`
                : "No analysis yet"
            }

          />




          <div className="mt-8">

            <KpiGrid

              repositories={projects.length}

              averageScore={averageScore}

              reports={
                Object.values(scores).filter((s) => s > 0).length
              }

            />

          </div>




          <div className="mt-8">

            <QuickActions />

          </div>





          <div className="mt-10">

            {loading ? (

              <DashboardSkeleton />

            ) : projects.length === 0 ? (

              <EmptyRepositories />

            ) : (

              <div className="space-y-5">

                {projects.map((project) => (

                  <RepositoryCard

                    key={project.id}

                    project={project}

                    score={scores[project.id]}

                    actionLoading={actionLoading[project.id] || ""}


                    onSync={() =>
                      syncProject(project.id)
                    }


                    onAnalyze={() =>
                      analyzeProject(project.id)
                    }


                    onDelete={() =>
                      deleteProject(project.id)
                    }


                  />

                ))}


              </div>

            )}

          </div>




          <div className="mt-10">

            <RecentActivity items={activities} />

          </div>



        </div>


      </main>


    </div>

  );

}