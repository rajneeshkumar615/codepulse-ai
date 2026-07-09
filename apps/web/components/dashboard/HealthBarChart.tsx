"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


interface Props {
  report: any;
}


export default function HealthBarChart({
  report,
}: Props) {


  const data = [
    {
      name: "Architecture",
      score: report.architecture ? 90 : 50,
    },

    {
      name: "Performance",
      score: report.performance?.length ? 85 : 50,
    },

    {
      name: "Security",
      score: report.security?.length ? 80 : 50,
    },

    {
      name: "Complexity",
      score:
        report.complexity === "Very High"
          ? 70
          : 85,
    },
  ];


  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">


      <h2 className="text-2xl font-bold">
        Health Metrics
      </h2>


      <p className="mt-1 text-sm text-gray-500">
        Engineering quality comparison
      </p>



      <div className="mt-6 h-[320px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart data={data}>


            <CartesianGrid
              strokeDasharray="3 3"
            />


            <XAxis
              dataKey="name"
            />


            <YAxis
              domain={[0,100]}
            />


            <Tooltip />


            <Bar
              dataKey="score"
              radius={[8,8,0,0]}
            />


          </BarChart>

        </ResponsiveContainer>


      </div>


    </div>
  );
}