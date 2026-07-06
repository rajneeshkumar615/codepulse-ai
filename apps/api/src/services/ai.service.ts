import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateReadme(project: {
  name: string;
  description?: string;
  githubUrl?: string;
}) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-latest",
  });

  const prompt = `
Generate a professional README.md for:

Name: ${project.name}
Description: ${project.description || "No description"}
GitHub: ${project.githubUrl || "Not provided"}

Return only markdown.
`;

  const result = await model.generateContent(prompt);

  const response = await result.response;
  return response.text();
}