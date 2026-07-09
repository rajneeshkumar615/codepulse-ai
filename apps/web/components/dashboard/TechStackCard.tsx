"use client";

import {
  Code2,
  Package,
  TestTube,
  Rocket,
  Palette,
} from "lucide-react";


interface Props {
  analysis: any;
}


export default function TechStackCard({
  analysis,
}: Props) {


  const items = [
    {
      title: "Framework",
      value: analysis.framework,
      icon: Code2,
    },

    {
      title: "Language",
      value: analysis.language,
      icon: Code2,
    },

    {
      title: "Package Manager",
      value: analysis.packageManager,
      icon: Package,
    },

    {
      title: "Testing",
      value: analysis.testing,
      icon: TestTube,
    },

    {
      title: "Styling",
      value: analysis.styling,
      icon: Palette,
    },

    {
      title: "Deployment",
      value: analysis.deployment,
      icon: Rocket,
    },
  ];


  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">


      <h2 className="text-2xl font-bold">
        Technology Stack
      </h2>


      <p className="mt-1 text-sm text-gray-500">
        Detected repository technologies
      </p>



      <div className="mt-6 grid gap-4 md:grid-cols-3">


        {items.map((item) => {

          const Icon = item.icon;


          return (

            <div
              key={item.title}
              className="rounded-xl border bg-gray-50 p-5"
            >

              <Icon
                size={24}
                className="mb-3"
              />


              <p className="text-sm text-gray-500">
                {item.title}
              </p>


              <h3 className="mt-1 text-lg font-bold">
                {item.value || "Unknown"}
              </h3>


            </div>

          );

        })}


      </div>


    </div>
  );
}