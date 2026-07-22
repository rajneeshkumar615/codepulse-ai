export function exportJSON(report: any) {
  const blob = new Blob(
    [JSON.stringify(report, null, 2)],
    {
      type: "application/json",
    }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "codepulse-report.json";
  a.click();

  URL.revokeObjectURL(url);
}

export function exportMarkdown(report: any) {
  const markdown = `
# CodePulse AI Report

## Engineering Score
${report.score}

## Summary
${report.summary}

## Strengths
${report.strengths.map((s: string) => `- ${s}`).join("\n")}

## Weaknesses
${report.weaknesses.map((s: string) => `- ${s}`).join("\n")}
`;

  const blob = new Blob([markdown], {
    type: "text/markdown",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "codepulse-report.md";
  a.click();

  URL.revokeObjectURL(url);
}