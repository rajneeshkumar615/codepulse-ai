export interface RepoChatInput {
  question: string;
  analysis: any;
}

export interface RepoChatResponse {
  answer: string;
  confidence: number;
  references: string[];
}

export function askRepoQuestion(
  input: RepoChatInput
): RepoChatResponse {
  const q = input.question.toLowerCase();
  const a = input.analysis;

  let answer = "";
  let confidence = 60;
  const references: string[] = [];

  // 🧠 What does repo do
  if (q.includes("what") && q.includes("do")) {
    answer = `This project is a ${a.framework || "Node.js"} application written in ${a.language || "unknown language"}. It follows a ${a.architecture?.type || "standard"} structure.`;
    confidence = 80;
    references.push("framework", "architecture");
  }

  // 🧠 Architecture question
  else if (q.includes("architecture") || q.includes("structure")) {
    answer = `The project uses ${a.architecture?.type || "unknown"} architecture with layers: ${
      a.architecture?.layers?.join(", ") || "not clearly defined"
    }.`;
    confidence = 85;
    references.push("architecture");
  }

  // 🧠 Backend question
  else if (q.includes("backend")) {
    answer = a.ci
      ? "Backend is structured with CI/CD and service-based modules."
      : "Backend exists but CI/CD setup is missing.";
    confidence = 70;
    references.push("ci");
  }

  // 🧠 Risk analysis
  else if (q.includes("risk") || q.includes("safe")) {
    const risks = a.ai?.risks || [];
    answer =
      risks.length > 0
        ? `Main risks: ${risks.join(", ")}`
        : "No major risks detected in current analysis.";
    confidence = 75;
    references.push("ai.risks");
  }

  // 🧠 Default fallback
  else {
    answer =
      "I analyzed the repository structure but need more specific question (architecture, backend, risks, etc.).";
    confidence = 50;
  }

  return {
    answer,
    confidence,
    references,
  };
}