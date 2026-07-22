import OpenAI from "openai";
import fs from "fs";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("OPENROUTER_API_KEY is missing.");
}

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanJson(text: string): string {
  return text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .replace(/,\s*}/g, "}")
    .replace(/,\s*]/g, "]")
    .trim();
}

function clamp(n: number): number {
  return Math.max(0, Math.min(100, n));
}

function normalizeAnalysis(parsed: any) {
  const metrics = parsed.metrics ?? {};

  metrics.maintainability =
    metrics.maintainability ??
    parsed.score ??
    70;

  metrics.security =
    metrics.security ??
    parsed.score ??
    70;

  metrics.performance =
    metrics.performance ??
    parsed.score ??
    70;

  metrics.architecture =
    metrics.architecture ??
    parsed.score ??
    70;

  metrics.documentation =
    metrics.documentation ??
    parsed.score ??
    70;

  metrics.testing =
    metrics.testing ??
    parsed.score ??
    70;

  return {
    executiveSummary:
      parsed.executiveSummary ??
      "Executive summary not available.",

    summary:
      parsed.summary ??
      "Summary not available.",

    score:
      Number(parsed.score ?? 0),

    complexity:
      parsed.complexity ?? "Unknown",

    architecture:
      parsed.architecture ?? {},

    strengths:
      Array.isArray(parsed.strengths) ? parsed.strengths : [],

    weaknesses:
      Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],

    security:
      Array.isArray(parsed.security)
        ? parsed.security
        : parsed.security?.issues ?? [],

    performance:
      Array.isArray(parsed.performance)
        ? parsed.performance
        : parsed.performance?.issues ?? [],

    recommendations:
      Array.isArray(parsed.recommendations)
        ? parsed.recommendations
        : [],

    roadmap:
      Array.isArray(parsed.roadmap)
        ? parsed.roadmap
        : [],

    metrics: {
      maintainability: clamp(Number(metrics.maintainability)),
      security: clamp(Number(metrics.security)),
      performance: clamp(Number(metrics.performance)),
      architecture: clamp(Number(metrics.architecture)),
      documentation: clamp(Number(metrics.documentation)),
      testing: clamp(Number(metrics.testing)),
    },

    riskAnalysis: {
      highestRisk:
        parsed.riskAnalysis?.highestRisk ?? "Unknown",

      technicalDebt:
        parsed.riskAnalysis?.technicalDebt ?? "Unknown",

      deploymentReadiness:
        parsed.riskAnalysis?.deploymentReadiness ?? "Unknown",

      overall:
        parsed.riskAnalysis?.overall ?? "Unknown",
    },

    repositoryMaturity:
      parsed.repositoryMaturity ?? {
        level: "Unknown",
        reason: "",
      },

    dependencyHealth:
      parsed.dependencyHealth ?? {
        overall: "",
        outdatedPackages: "",
        securityRisk: "",
        notes: "",
      },

    engineeringInsights:
      Array.isArray(parsed.engineeringInsights)
        ? parsed.engineeringInsights
        : [],

    productionReadiness:
      parsed.productionReadiness ?? {
        grade: "Unknown",
        ready: false,
        criticalBlockers: [],
        deploymentRisks: [],
        summary: "",
      },

    repositoryFacts:
      parsed.repositoryFacts ?? {
        frameworks: [],
        languages: [],
        databases: [],
        deployment: [],
        testing: [],
        ci: [],
        packageManager: "",
        confidence: "Low",
      },
  };
}

async function generate(
  prompt: string,
  retries = 5
): Promise<string> {
  let delay = 2000;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await client.chat.completions.create({
        model: "nvidia/nemotron-3-ultra-550b-a55b:free",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
        max_tokens: 2500,
      });

      if (
        !result.choices ||
        result.choices.length === 0 ||
        !result.choices[0]?.message?.content
      ) {
        throw new Error("Model returned an empty response.");
      }

      return result.choices[0].message.content.trim();
    } catch (error: any) {
      const message =
        error?.message || "Unknown Gemini error";

      console.error(
        `[Gemini] Attempt ${attempt}/${retries} failed`
      );
      console.error(message);

      const isRateLimit =
        message.includes("429") ||
        message.includes("Quota exceeded") ||
        message.includes("RESOURCE_EXHAUSTED");

      if (isRateLimit) {
        const retryMatch =
          message.match(/retry in ([0-9.]+)s/i);

        const retrySeconds = retryMatch
          ? Math.ceil(Number(retryMatch[1]))
          : Math.ceil(delay / 1000);

        console.log(
          `[Gemini] Rate limited. Waiting ${retrySeconds}s...`
        );

        await sleep(retrySeconds * 1000);

        delay *= 2;

        continue;
      }

      if (attempt < retries) {
        console.log(
          `[Gemini] Retrying in ${delay / 1000}s...`
        );

        await sleep(delay);

        delay *= 2;

        continue;
      }

      throw new Error(message);
    }
  }

  throw new Error(
    "AI service is temporarily unavailable. Please try again in about a minute."
  );
}

export async function askGeminiJSON(prompt: string) {
  let text: string;

  try {
    text = await generate(prompt);
  } catch (error: any) {
    throw new Error(
      error.message ||
        "AI analysis is temporarily unavailable. Please try again later."
    );
  }

  // Remove markdown code fences if Gemini returns them
  text = cleanJson(text);

  console.log(
    `Gemini response received (${text.length} chars)`
  );

  // Extract JSON object
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("No JSON returned.");
  }

  let json = text.slice(start, end + 1);
  json = cleanJson(json);

  try {
    const parsed = JSON.parse(json);

    if (!parsed.metrics) {
      console.warn("Gemini did not return metrics.");
    }

    if (!parsed.repositoryFacts) {
      console.warn("Gemini did not return repositoryFacts.");
    }

    if (!parsed.roadmap) {
      console.warn("Gemini did not return roadmap.");
    }

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !parsed.executiveSummary
    ) {
      throw new Error("Incomplete Gemini response.");
    }

    return normalizeAnalysis(parsed);
  } catch (error) {
    console.error("Failed to parse AI response:", error);

    fs.writeFileSync(
      "last-ai-response.json",
      json,
      "utf8"
    );

    console.error(
      "Raw AI response saved to last-ai-response.json"
    );

    throw new Error("AI returned invalid JSON.");
  }
}

export async function askGeminiChat(prompt: string) {
  try {
    return await generate(prompt);
  } catch {
    throw new Error(
      "AI assistant is temporarily busy. Please wait a minute and try again."
    );
  }
}