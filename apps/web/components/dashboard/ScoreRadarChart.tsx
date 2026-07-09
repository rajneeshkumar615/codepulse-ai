"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";


interface Props {
  report: any;
}


export default function ScoreRadarChart({
  report,
}: Props) {


  const data = [
    {
      subject: "Architecture",
      score: report.architecture ? 90 : 50,
    },

    {
      subject: "Performance",
      score: report.performance?.length ? 85 : 50,
    },

    {
      subject: "Security",
      score: report.security?.length ? 80 : 50,
    },

    {
      subject: "Complexity",
      score:
        report.complexity === "Very High"
          ? 70
          : 85,
    },

    {
      subject: "Overall",
      score: report.score || 0,
    },
  ];


  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">


      <h2 className="text-2xl font-bold">
        Engineering Score Radar
      </h2>


      <p className="mt-1 text-sm text-gray-500">
        AI evaluated repository dimensions
      </p>



      <div className="mt-6 h-[350px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <RadarChart data={data}>

            <PolarGrid />

            <PolarAngleAxis
              dataKey="subject"
            />

            <PolarRadiusAxis
              domain={[0,100]}
            />


            <Radar
              dataKey="score"
              fill="currentColor"
              stroke="currentColor"
              fillOpacity={0.5}
            />

          </RadarChart>

        </ResponsiveContainer>


      </div>


    </div>
  );
}