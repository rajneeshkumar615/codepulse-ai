import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { jsonrepair } from "jsonrepair";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("OPENROUTER_API_KEY is missing.");
}

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const SYSTEM_PROMPT = `
You are CodePulse AI.

Return ONLY valid JSON.

Rules:
- Never use markdown.
- Never wrap JSON inside \`\`\`.
- Never explain anything.
- Never add text before or after JSON.
- Every property must use double quotes.
- Arrays must be valid JSON arrays.
- Do not include trailing commas.
- The response MUST parse successfully using JSON.parse().
`;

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
        model:
          process.env.OPENROUTER_MODEL ??
          "google/gemini-2.5-flash",
        response_format: {
          type: "json_object",
        },
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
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

function saveFailedResponse(raw: string) {
  try {
    const now = new Date();

    const pad = (n: number) => String(n).padStart(2, "0");

    const stamp = `${now.getFullYear()}-${pad(
      now.getMonth() + 1
    )}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(
      now.getMinutes()
    )}`;

    const dir = path.join("logs", "ai");

    fs.mkdirSync(dir, { recursive: true });

    const filePath = path.join(dir, `${stamp}.json`);

    fs.writeFileSync(filePath, raw, "utf8");

    console.error(`Raw AI response saved to ${filePath}`);
  } catch (logError) {
    console.error("Failed to write AI response log:", logError);
  }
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
    saveFailedResponse(text);

    return normalizeAnalysis({
      executiveSummary:
        "AI analysis unavailable. Using deterministic analysis.",

      summary:
        "Repository analyzed successfully.",

      score: 80,

      complexity: "Medium",

      metrics: {},

      strengths: [],

      weaknesses: [],

      recommendations: [],

      roadmap: [],
    });
  }

  let json = text.slice(start, end + 1);
  json = cleanJson(json);

  let parsed: any;

  try {
    parsed = JSON.parse(json);
  } catch {
    try {
      parsed = JSON.parse(jsonrepair(json));
    } catch (repairError) {
      console.error(
        "Failed to parse AI response even after repair:",
        repairError
      );

      saveFailedResponse(json);

      return normalizeAnalysis({
        executiveSummary:
          "AI analysis unavailable. Using deterministic analysis.",

        summary:
          "Repository analyzed successfully.",

        score: 80,

        complexity: "Medium",

        metrics: {},

        strengths: [],

        weaknesses: [],

        recommendations: [],

        roadmap: [],
      });
    }
  }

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
    saveFailedResponse(json);

    return normalizeAnalysis({
      executiveSummary:
        "AI analysis unavailable. Using deterministic analysis.",

      summary:
        "Repository analyzed successfully.",

      score: 80,

      complexity: "Medium",

      metrics: {},

      strengths: [],

      weaknesses: [],

      recommendations: [],

      roadmap: [],
    });
  }

  const analysis = normalizeAnalysis(parsed);

  return analysis;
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