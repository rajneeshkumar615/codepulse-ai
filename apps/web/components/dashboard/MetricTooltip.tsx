"use client";

interface Props {
  title: string;
  value: number;
}

export default function MetricTooltip({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 shadow-xl">
      <div className="text-xs uppercase tracking-wider text-slate-400">
        {title}
      </div>

      <div className="mt-1 text-lg font-bold text-white">
        {value}
      </div>
    </div>
  );
}