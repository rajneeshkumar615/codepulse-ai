"use client";

interface ScoreGaugeProps {
  score: number;
}

export default function ScoreGauge({
  score,
}: ScoreGaugeProps) {
  let color = "text-red-600";
  let status = "Critical";

  if (score >= 80) {
    color = "text-green-600";
    status = "Excellent";
  } else if (score >= 60) {
    color = "text-yellow-500";
    status = "Good";
  } else if (score >= 40) {
    color = "text-orange-500";
    status = "Needs Improvement";
  }


  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm flex flex-col items-center justify-center">

      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
        Engineering Score
      </h3>


      <div className="relative mt-5 flex h-36 w-36 items-center justify-center">

        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(currentColor ${score}%, #e5e7eb ${score}% )`,
          }}
        />

        <div className="absolute flex h-28 w-28 items-center justify-center rounded-full bg-white">

          <div className="text-center">

            <div
              className={`text-4xl font-bold ${color}`}
            >
              {score}
            </div>

            <div className="text-xs text-gray-400">
              /100
            </div>

          </div>

        </div>

      </div>


      <p className={`mt-4 font-semibold ${color}`}>
        {status}
      </p>

    </div>
  );
}