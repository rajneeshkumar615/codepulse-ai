"use client";

import { pdf } from "@react-pdf/renderer";
import CodePulseReport from "@/components/pdf/CodePulseReport";

export async function exportPDF(
  report: any,
  project: any
) {
  try {
    const blob = await pdf(
      <CodePulseReport
        report={report}
        project={project}
      />
    ).toBlob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `${project?.name || "CodePulse"}-Report.pdf`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("PDF Export Failed:", error);
    throw error;
  }
}