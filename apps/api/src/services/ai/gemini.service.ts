import { GoogleGenerativeAI } from "@google/generative-ai";

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = client.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function askGemini(prompt: string) {
  const result = await model.generateContent(prompt);

  let text = result.response.text().trim();

  // Remove markdown code fences if Gemini returns them
  text = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  // Extract JSON object
  const match = text.match(/\{[\s\S]*\}/);

  if (!match) {
    throw new Error("Gemini did not return valid JSON");
  }

  return JSON.parse(match[0]);
}