"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import ScoreRadarChart from "@/components/dashboard/ScoreRadarChart";
import InsightListCard from "@/components/InsightListCard";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import RepositoryStats from "@/components/dashboard/RepositoryStats";
import RepositoryHealth from "@/components/dashboard/RepositoryHealth";
import ScoreGauge from "@/components/ScoreGauge";
import RepositoryHeader from "@/components/RepositoryHeader";
import SecurityCard from "@/components/SecurityCard";
import PerformanceCard from "@/components/PerformanceCard";
import ArchitectureCard from "@/components/ArchitectureCard";
import HealthBarChart from "@/components/dashboard/HealthBarChart";
import TechStackCard from "@/components/dashboard/TechStackCard";

import { apiGet } from "@/lib/api";

export default function ProjectReportPage() {
  const { id } = useParams();

  const [project, setProject] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function load() {
      try {
        const res = await apiGet(`/api/projects/${id}/analysis`);

        setProject(res.project);
        setAnalysis(res.analysis);

      } catch (err) {
        console.error(err);

      } finally {
        setLoading(false);
      }
    }


    if (id) load();

  }, [id]);


  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }


  if (!analysis) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Analysis not found.
      </div>
    );
  }


  const report = analysis.aiReport;


  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />


      <main className="flex-1">

        <Topbar />


        <div className="p-8">


          <Link
            href="/dashboard"
            className="text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </Link>



          {/* Repository Header */}

          <div className="mt-5">

            <RepositoryHeader
              project={project}
            />

          </div>




          {/* Engineering Score */}

          <div className="mt-6">

            <ScoreGauge
              score={report.score}
            />

          </div>




          {/* Repository Statistics */}

          <div className="mt-8">

            <RepositoryStats
              analysis={analysis}
              score={report.score}
            />

          </div>





          {/* Repository Health */}

          <div className="mt-8">

            <RepositoryHealth
              report={report}
            />

          </div>





          {/* Engineering Score Radar */}

          <div className="mt-8">

            <ScoreRadarChart
              report={report}
            />

          </div>





          {/* Health Comparison Chart */}

          <div className="mt-8">

            <HealthBarChart
              report={report}
            />

          </div>





          {/* Technology Stack */}

          <div className="mt-8">

            <TechStackCard
              analysis={analysis}
            />

          </div>





          {/* Repository Summary */}

          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">


            <h2 className="text-2xl font-bold">
              Repository Summary
            </h2>


            <p className="mt-4 leading-8 text-gray-700">
              {report.summary}
            </p>


          </div>






          {/* Architecture Intelligence */}

          {report.architecture && (

            <div className="mt-8">

              <ArchitectureCard
                architecture={report.architecture}
                complexity={report.complexity}
              />

            </div>

          )}







          {/* Performance Intelligence */}

          <div className="mt-8">

            <PerformanceCard
              items={report.performance}
            />

          </div>







          {/* Security Intelligence */}

          <div className="mt-8">

            <SecurityCard
              items={report.security}
            />

          </div>








          {/* AI Insights */}

          <div className="mt-8">


            <InsightListCard
              title="Strengths"
              items={report.strengths}
            />



            <InsightListCard
              title="Weaknesses"
              items={report.weaknesses}
            />



            <InsightListCard
              title="Recommendations"
              items={report.recommendations}
            />


          </div>



        </div>

      </main>


    </div>
  );
}