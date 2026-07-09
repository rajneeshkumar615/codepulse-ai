"use client";

interface Props {
  report: any;
}

export default function RepositoryHealth({
  report,
}: Props) {

  const healthItems = [
    {
      title: "Architecture",
      value: report.architecture ? "Analyzed" : "Unknown",
      progress: report.architecture ? 90 : 40,
    },
    {
      title: "Performance",
      value:
        report.performance?.length
          ? "Excellent"
          : "Unknown",
      progress:
        report.performance?.length
          ? 85
          : 40,
    },
    {
      title: "Security",
      value:
        report.security?.length
          ? "Reviewed"
          : "Unknown",
      progress:
        report.security?.length
          ? 80
          : 40,
    },
    {
      title: "Complexity",
      value: report.complexity || "Unknown",
      progress:
        report.complexity === "Very High"
          ? 70
          : 85,
    },
  ];


  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">


      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            Repository Health
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            AI generated engineering quality overview
          </p>

        </div>


        <div className="rounded-xl bg-gray-100 px-5 py-3 text-center">

          <p className="text-sm text-gray-500">
            Overall Score
          </p>

          <p className="text-3xl font-bold">
            {report.score}
          </p>

        </div>


      </div>



      <div className="mt-8 grid gap-6 md:grid-cols-2">


        {healthItems.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border bg-gray-50 p-5"
          >

            <div className="flex justify-between">

              <h3 className="font-semibold">
                {item.title}
              </h3>


              <span className="text-sm text-gray-500">
                {item.value}
              </span>

            </div>



            <div className="mt-4 h-3 rounded-full bg-gray-200">

              <div
                className="h-3 rounded-full bg-blue-600"
                style={{
                  width: `${item.progress}%`,
                }}
              />

            </div>


            <p className="mt-2 text-sm text-gray-500">
              Health score {item.progress}%
            </p>


          </div>

        ))}


      </div>


    </div>
  );
}