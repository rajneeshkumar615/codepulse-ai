import { askGemini } from "./gemini.service";
import { buildRepositoryPrompt } from "./prompt.builder";

export interface AIRepositoryAnalysis {
  summary: string;
  score: number;
  complexity: string;
  architecture: string;
  strengths: string[];
  weaknesses: string[];
  security: string[];
  performance: string[];
  recommendations: string[];
}

export async function analyzeRepositoryWithAI(
  context: any
): Promise<AIRepositoryAnalysis> {
  const prompt = buildRepositoryPrompt(context);

  try {
    const analysis = await askGemini(prompt);

    return analysis as AIRepositoryAnalysis;
  } catch (error) {
    console.error("Gemini analysis failed:", error);

    return {
      summary: "AI analysis could not be generated.",
      score: 0,
      complexity: "Unknown",
      architecture: "",
      strengths: [],
      weaknesses: [],
      security: [],
      performance: [],
      recommendations: [],
    };
  }
}