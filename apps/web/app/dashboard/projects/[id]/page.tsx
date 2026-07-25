"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EngineeringGraph from "@/components/dashboard/EngineeringGraph";
import ScoreRadarChart from "@/components/dashboard/ScoreRadarChart";
import InsightListCard from "@/components/InsightListCard";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import RepositoryStats from "@/components/dashboard/RepositoryStats";
import RepositoryHealth from "@/components/dashboard/RepositoryHealth";
import SecurityCard from "@/components/SecurityCard";
import PerformanceCard from "@/components/PerformanceCard";
import ArchitectureCard from "@/components/ArchitectureCard";
import HealthBarChart from "@/components/dashboard/HealthBarChart";
import TechStackCard from "@/components/dashboard/TechStackCard";
import Section from "@/components/Section";
import { HeroIntelligenceCanvas } from "@/components/dashboard/hero";
import RiskAnalysisCard from "@/components/dashboard/RiskAnalysisCard";
import RepositoryMaturityCard from "@/components/dashboard/RepositoryMaturityCard";
import EngineeringRoadmap from "@/components/report/EngineeringRoadmap";
import RepositoryHero from "@/components/report/RepositoryHero";
// import AnalysisPipeline from "@/components/report/AnalysisPipeline";
import ReportNavigation from "@/components/report/ReportNavigation";
import ScoreGauge from "@/components/ScoreGauge";
import AIAnalysisPipeline from "@/components/report/AIAnalysisPipeline";
import RepositoryTimeline from "@/components/report/RepositoryTimeline";
import ArchitectureFlow from "@/components/report/ArchitectureFlow";
import ReportStatusBar from "@/components/report/ReportStatusBar";
import EngineeringHeatmap from "@/components/report/EngineeringHeatmap";
import AIExecutiveSummary from "@/components/report/AIExecutiveSummary";
import HealthMatrix from "@/components/report/HealthMatrix";
import RepositoryInsightsPanel from "@/components/report/RepositoryInsightsPanel";
import RepositoryTrend from "@/components/report/RepositoryTrend";
import ExecutiveSummary from "@/components/report/ExecutiveSummary";
import AnalysisHistory from "@/components/report/AnalysisHistory";
import ScoreTrendChart from "@/components/report/ScoreTrendChart";
import AnalysisComparison from "@/components/report/AnalysisComparison";
import RepositoryChat from "@/components/report/RepositoryChat";
import { exportPDF } from "@/lib/exportPdf";
import RepositoryActivityFeed from "@/components/report/RepositoryActivityFeed";
import RepositoryExplorer from "@/components/report/RepositoryExplorer";
import {
  exportJSON,
  exportMarkdown,
} from "@/lib/exportReport";
import { shareReport } from "@/lib/shareReport";
import RepositoryFacts from "@/components/report/RepositoryFacts";
import LoadingAnalysis from "@/components/report/LoadingAnalysis";
import AnalysisNotFound from "@/components/report/AnalysisNotFound";
import {
  buildActivities,
  buildTrendItems,
} from "@/lib/report-utils";
import { buildHeroData } from "@/lib/hero-builder";
import { useProjectAnalysis } from "@/hooks/useProjectAnalysis";

export default function ProjectReportPage() {
  const { id } = useParams();

  const {
    project,
    analysis,
    history,
    tree,
    loading,
    isAnalyzing,
    handleAnalyzeAgain,
  } = useProjectAnalysis(id as string);

  if (loading) {
    return <LoadingAnalysis />;
  }

  if (!analysis) {
    return <AnalysisNotFound />;
  }

  const report = analysis;

  console.log("========== DEBUG ==========");
  console.log("analysis:", analysis);
  console.log("analysis.createdAt:", analysis.createdAt);
  console.log("report.repository:", report.repository);
  console.log("report.repositoryFacts:", report.repositoryFacts);
  console.log("report.repositoryMaturity:", report.repositoryMaturity);
  console.log("report.riskAnalysis:", report.riskAnalysis);
  console.log("report.ai:", report.ai);
  console.log("===========================");

  console.log("FULL REPORT");
  console.log(report);

  console.log("Architecture");
  console.log(report.architecture);

  console.log("Strengths");
  console.log(report.strengths);

  console.log("Weaknesses");
  console.log(report.weaknesses);

  console.log("Performance");
  console.log(report.performance);

  console.log("Security");
  console.log(report.security);

  console.log("Recommendations");
  console.log(report.recommendations);

  console.log("Roadmap");
  console.log(report.roadmap);

  console.log("AI Report:", report);
  console.log("report.score:", report?.score);
  console.log("report.ai:", report?.ai);
  console.log("report.ai.score:", report?.ai?.score);

  const hero = buildHeroData({
    project,
    analysis,
  });

  const trendItems = buildTrendItems(history);

  const activities = buildActivities(project, analysis);

  // Unified score/health, sourced from deterministic AI insights first
  const score =
    report.ai?.score ??
    report.score ??
    report.metrics?.overall ??
    0;

  const health:
    | "Excellent"
    | "Good"
    | "Needs Attention"
    | "Critical" =
    report.ai?.repositoryHealth === "Excellent"
      ? "Excellent"
      : report.ai?.repositoryHealth === "Good"
      ? "Good"
      : report.ai?.repositoryHealth === "Fair"
      ? "Needs Attention"
      : score >= 85
      ? "Excellent"
      : score >= 70
      ? "Good"
      : score >= 50
      ? "Needs Attention"
      : "Critical";

  const maturity: string =
    report.ai?.maturity ??
    report.repositoryMaturity?.level ??
    "Unknown";

  const risk: string =
    report.riskAnalysis?.overall ??
    report.riskAnalysis?.technicalDebt ??
    report.ai?.technicalDebt ??
    "Unknown";

  const strengths =
    report.ai?.strengths?.length ? report.ai.strengths : report.strengths;

  const weaknesses =
    report.ai?.weaknesses?.length ? report.ai.weaknesses : report.weaknesses;

  const summary = report.ai?.summary ?? report.summary;

  const recommendations =
    report.ai?.roadmap ??
    report.roadmap ??
    report.recommendations ??
    [];

  const repositoryFacts =
    report.repositoryFacts ?? {
      frameworks: report.repository?.framework
        ? [report.repository.framework]
        : [],
      languages: report.repository?.language
        ? [report.repository.language]
        : [],
      databases: report.repository?.database
        ? [report.repository.database]
        : [],
      deployment: report.repository?.deployment
        ? [report.repository.deployment]
        : [],
      testing: report.repository?.testing
        ? [report.repository.testing]
        : [],
      ci: report.repository?.ci
        ? [report.repository.ci]
        : [],
    };

  const lastAnalyzedDate = analysis.createdAt
    ? new Date(analysis.createdAt)
    : undefined;

  const handleExportJson = () => {
    exportJSON(report);
  };

  const handleExportMarkdown = () => {
    exportMarkdown(report);
  };

  const handleExportPdf = async () => {
    try {
      await exportPDF(report, project);
    } catch (error) {
      console.error(error);
    }
  };

  const handleShare = async () => {
    await shareReport(id as string);
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Topbar />

        <ReportStatusBar
          repository={project?.name ?? "Repository"}
          score={score}
          health={health}
          lastAnalyzed={lastAnalyzedDate}
        />

        <div className="mx-auto w-full max-w-[1700px] px-6 py-8 2xl:px-10">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Dashboard
          </Link>

          {/* AI Repository Hero */}
          <div id="overview" className="mt-5 scroll-mt-24">
            <RepositoryHero
              repositoryName={project.name}
              owner={project.githubOwner ?? "Unknown"}
              language={
                report.repositoryFacts?.languages?.[0] ??
                report.repository?.language ??
                analysis.language ??
                "Unknown"
              }
              framework={
                report.repositoryFacts?.frameworks?.[0] ??
                report.repository?.framework ??
                analysis.framework ??
                "Unknown"
              }
              stars={project.stars ?? 0}
              branch={project.defaultBranch ?? "main"}
              visibility={project.isPrivate ? "Private" : "Public"}
              overallScore={score}
              repositoryHealth={health}
              analysisStatus="Completed"
              lastAnalyzed={lastAnalyzedDate}
              repositoryUrl={project.githubUrl}
              onAnalyzeAgain={handleAnalyzeAgain}
              isAnalyzing={isAnalyzing}
              onExportJson={handleExportJson}
              onExportMarkdown={handleExportMarkdown}
              onExportPdf={handleExportPdf}
              onShare={handleShare}
            />
          </div>

          {/* AI Executive Summary */}
          <div className="mt-10 scroll-mt-24">
            <ExecutiveSummary
              score={score}
              health={health}
              maturity={maturity}
              risk={risk}
            />
          </div>

          {/* AI Analysis Pipeline */}
          <div className="mt-10 scroll-mt-24">
            <AIAnalysisPipeline />
          </div>

          {/* AI Intelligence Pipeline */}
          <div className="mt-10 scroll-mt-24">
            <HeroIntelligenceCanvas
              repositoryName={project?.name}
              metrics={hero.metrics}
              nodes={hero.nodes}
              edges={hero.edges}
              insights={hero.insights}
              loading={loading}
              status={hero.status}
              lastAnalyzedLabel={hero.lastAnalyzed}
            />
          </div>

          <RepositoryTimeline
            importedAt={project.createdAt}
            syncedAt={project.updatedAt}
            analyzedAt={analysis.createdAt}
          />
          <div className="mt-10 scroll-mt-24">
            <ReportNavigation />
          </div>

          {/* B — Engineering Score + C — Repository Health */}
          <div className="mt-10 grid grid-cols-1 xl:grid-cols-[420px_420px_minmax(0,1fr)] gap-6">
            <ScoreGauge
              score={score}
              metrics={{
                maintainability: report.metrics?.maintainability ?? 0,
                security: report.metrics?.security ?? 0,
                performance: report.metrics?.performance ?? 0,
                architecture: report.metrics?.architecture ?? 0,
                documentation: report.metrics?.documentation ?? 0,
                testing: report.metrics?.testing ?? 0,
              }}
            />

            <div className="space-y-6">
              <RepositoryInsightsPanel
                score={score}
                health={health}
                strengths={strengths}
                weaknesses={weaknesses}
                trends={trendItems}
              />

              <RepositoryTrend items={trendItems} />
            </div>

            <div className="space-y-6">
              <RepositoryHealth report={report} />

              <RepositoryFacts analysis={report} />
            </div>
          </div>

          <div className="mt-6">
            <HealthMatrix
              metrics={[
                {
                  name: "Maintainability",
                  value: report.metrics?.maintainability ?? 0,
                },
                {
                  name: "Security",
                  value: report.metrics?.security ?? 0,
                },
                {
                  name: "Performance",
                  value: report.metrics?.performance ?? 0,
                },
                {
                  name: "Architecture",
                  value: report.metrics?.architecture ?? 0,
                },
                {
                  name: "Documentation",
                  value: report.metrics?.documentation ?? 0,
                },
                {
                  name: "Testing",
                  value: report.metrics?.testing ?? 0,
                },
              ]}
            />
          </div>

          {/* Repository Stats — full width, own row */}
          <div className="mt-6">
            <RepositoryStats
              analysis={analysis}
              score={score}
            />
          </div>

          {/* AI Engineering Graph */}
          <div className="mt-10 scroll-mt-24">
            <EngineeringGraph
              metrics={report.metrics}
              score={score}
            />
          </div>

          <div className="mt-10 scroll-mt-24">
            <EngineeringHeatmap
              metrics={report.metrics}
            />
          </div>

          {/* D — Engineering Charts */}
          <div id="analytics">
            <Section
              title="Engineering Analytics"
              subtitle="Radar and comparison views of the current run"
              className="mt-12 scroll-mt-24"
            >
              <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
                <ScoreRadarChart report={report} />
                <HealthBarChart report={report} />
              </div>
            </Section>
          </div>

          {/* Technology Stack */}
          <div id="techstack" className="mt-10 scroll-mt-24">
            <TechStackCard analysis={analysis} />
          </div>

          {/* Repository Summary */}
          <div id="summary" className="mt-10 scroll-mt-24">
            <AIExecutiveSummary
              summary={summary}
              score={score}
              health={health}
            />
          </div>

          {/* Analysis History */}
          <div className="mt-10 scroll-mt-24">
            <AnalysisHistory history={history} />

            <div className="mt-8">
              <ScoreTrendChart history={history} />
            </div>

            <div className="mt-8">
              <AnalysisComparison history={history} />
            </div>
          </div>

          {/* Repository Activity + Explorer */}
          <div className="mt-10 grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)] scroll-mt-24">
            <RepositoryActivityFeed activities={activities} />
            <RepositoryExplorer tree={tree} />
          </div>

          <div
            id="risk"
            className="mt-10 grid gap-6 lg:grid-cols-2 scroll-mt-24"
          >
            <RiskAnalysisCard
              risk={{
                highestRisk:
                  report.ai?.risks?.[0] ??
                  report.riskAnalysis?.highestRisk ??
                  "No major risks detected.",

                technicalDebt:
                  report.ai?.technicalDebt ??
                  report.riskAnalysis?.technicalDebt ??
                  "Unknown",

                deploymentReadiness:
                  report.ai?.deploymentReadiness ??
                  report.riskAnalysis?.deploymentReadiness ??
                  "Unknown",

                overall:
                  report.ai?.repositoryHealth ??
                  report.riskAnalysis?.overall ??
                  "Unknown",
              }}
            />

            <RepositoryMaturityCard
              maturity={{
                level:
                  report.ai?.maturity ??
                  report.repositoryMaturity?.level ??
                  "Prototype",

                reason:
                  report.repositoryMaturity?.reason ??
                  report.ai?.summary ??
                  "Repository maturity estimated from engineering analysis.",
              }}
            />
          </div>

          {/* E — Intelligence Cards */}
          <div id="intelligence">
            <Section title="Intelligence" className="mt-12 scroll-mt-24">
              <div className="space-y-8">
                <ArchitectureFlow
                  framework={
                    report.repositoryFacts?.frameworks?.[0] ??
                    report.repository?.framework ??
                    analysis.framework ??
                    "Unknown"
                  }
                  language={
                    report.repositoryFacts?.languages?.[0] ??
                    report.repository?.language ??
                    analysis.language ??
                    "Unknown"
                  }
                  database={
                    repositoryFacts?.databases?.[0] ??
                    repositoryFacts?.database ??
                    "Unknown"
                  }
                  aiProvider="Gemini AI"
                />

                {report.architecture && (
                  <ArchitectureCard
                    architecture={report.architecture}
                    complexity={report.complexity}
                  />
                )}

                <PerformanceCard items={report.performance} />

                <SecurityCard items={report.security} />
              </div>
            </Section>
          </div>

          {/* AI Insights */}
          <div id="insights">
            <Section title="AI Insights" className="mt-12 scroll-mt-24">
              <div className="grid gap-6 lg:grid-cols-2">
                <InsightListCard title="Strengths" items={strengths} />
                <InsightListCard title="Weaknesses" items={weaknesses} />
              </div>

              <div className="mt-8">
                <EngineeringRoadmap
                  recommendations={recommendations}
                />
              </div>
            </Section>
          </div>

          {/* Repository Chat — placed last, after all report/history sections */}
          <div id="chat" className="mt-14 scroll-mt-24">
            <RepositoryChat projectId={id as string} />
          </div>
        </div>
      </main>
    </div>
  );
}