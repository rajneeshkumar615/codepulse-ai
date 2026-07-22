import { askGeminiChat } from "../ai/gemini.service";
import { getRepositoryContext } from "./chat.context.service";

export async function repositoryChat(
  projectId: string,
  question: string
): Promise<string> {
  const context = await getRepositoryContext(projectId);

  const prompt = `
You are CodePulse AI.

You answer ONLY using the repository analysis below.

Never invent facts.

If the answer cannot be inferred from the repository analysis, respond exactly:

"Cannot be determined from the available repository analysis."

==============================
Repository Analysis
==============================

${context}

==============================
Question
==============================

${question}

Answer like a senior software engineer.
`;

  return await askGeminiChat(prompt);
}