"use client";

import {
  Globe,
  Star,
  GitFork,
  Code2,
} from "lucide-react";

interface RepositoryHeaderProps {
  project: any;
}

export default function RepositoryHeader({
  project,
}: RepositoryHeaderProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        {/* Repository Information */}
        <div className="space-y-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {project?.name}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Repository Intelligence Report
            </p>
          </div>


          <a
            href={project?.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
          >
            <Globe size={17} />
            {project?.githubUrl}
          </a>


          {project?.description && (
            <p className="max-w-2xl text-gray-600 leading-relaxed">
              {project.description}
            </p>
          )}

        </div>


        {/* Repository Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <MetricCard
            icon={<Star size={22} />}
            label="Stars"
            value={project?.stars ?? 0}
            iconStyle="text-yellow-500"
          />


          <MetricCard
            icon={<GitFork size={22} />}
            label="Forks"
            value={project?.forks ?? 0}
            iconStyle="text-blue-500"
          />


          <MetricCard
            icon={<Code2 size={22} />}
            label="Language"
            value={project?.language || "Unknown"}
            iconStyle="text-green-600"
          />

        </div>

      </div>

    </div>
  );
}


function MetricCard({
  icon,
  label,
  value,
  iconStyle,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  iconStyle: string;
}) {
  return (
    <div className="min-w-[120px] rounded-xl border bg-gray-50 p-4">

      <div className={`${iconStyle} mb-3`}>
        {icon}
      </div>

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <h3 className="mt-1 text-xl font-bold text-gray-900">
        {value}
      </h3>

    </div>
  );
}