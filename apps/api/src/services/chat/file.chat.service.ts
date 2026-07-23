import { askGeminiChat } from "../ai/gemini.service";
import { getRepositoryContext } from "./chat.context.service";

export async function fileChat(
  projectId: string,
  filePath: string,
  question: string
): Promise<string> {
  const context = await getRepositoryContext(projectId);

  const prompt = `
You are CodePulse AI.

The user is asking specifically about this file:

${filePath}

Repository Context:

${context}

Question:

${question}

Focus ONLY on the requested file.

If the requested file cannot be found, reply exactly:

"Cannot be determined from the available repository analysis."
`;

  return askGeminiChat(prompt);
}