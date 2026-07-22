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
  let confidence = 90;
  const references: string[] = [];

  // Summary
  if (
    q.includes("summary") ||
    q.includes("overview") ||
    q.includes("what does")
  ) {
    answer =
      a.summary ||
      "No repository summary is available.";

    references.push("summary");
  }

  // Architecture
  else if (
    q.includes("architecture") ||
    q.includes("structure")
  ) {
    answer =
      a.architecture ||
      "Architecture information is unavailable.";

    references.push("architecture");
  }

  // Strengths
  else if (
    q.includes("strength") ||
    q.includes("good")
  ) {
    answer = Array.isArray(a.strengths)
      ? a.strengths.join("\n• ")
      : "No strengths detected.";

    references.push("strengths");
  }

  // Weaknesses
  else if (
    q.includes("weak") ||
    q.includes("issue") ||
    q.includes("problem")
  ) {
    answer = Array.isArray(a.weaknesses)
      ? a.weaknesses.join("\n• ")
      : "No weaknesses detected.";

    references.push("weaknesses");
  }

  // Security
  else if (q.includes("security")) {
    answer = Array.isArray(a.security)
      ? a.security.join("\n• ")
      : "No security analysis available.";

    references.push("security");
  }

  // Performance
  else if (
    q.includes("performance") ||
    q.includes("speed")
  ) {
    answer = Array.isArray(a.performance)
      ? a.performance.join("\n• ")
      : "No performance analysis available.";

    references.push("performance");
  }

  // Recommendations
  else if (
    q.includes("recommend") ||
    q.includes("improve")
  ) {
    answer = Array.isArray(a.recommendations)
      ? a.recommendations.join("\n• ")
      : "No recommendations available.";

    references.push("recommendations");
  }

  // Complexity
  else if (q.includes("complexity")) {
    answer =
      a.complexity ||
      "Complexity information unavailable.";

    references.push("complexity");
  }

  // Score
  else if (
    q.includes("score") ||
    q.includes("rating")
  ) {
    answer = `Engineering Score: ${a.score}/100`;

    references.push("score");
  }

  // Default
  else {
    answer =
      "I can answer questions about the repository summary, architecture, strengths, weaknesses, security, performance, complexity, recommendations, or engineering score.";

    confidence = 60;
  }

  return {
    answer,
    confidence,
    references,
  };
}