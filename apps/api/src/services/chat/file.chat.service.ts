import { askGeminiChat } from "../ai/gemini.service";
import { getRepositoryContext } from "./chat.context.service";

export async function repositoryChat(
  projectId: string,
  question: string
): Promise<string> {
  const context = await getRepositoryContext(projectId);

  const prompt = `
You are CodePulse AI.

You answer using BOTH:

1. Repository engineering analysis
2. Repository file contents
3. Repository tree
4. Important files

If README.md exists, you MUST analyze it.

If package.json exists, you MUST inspect it.

If src/, app/, components/, prisma/, docs/ exist, use them when answering.

Never answer "Cannot be determined" unless the required file truly does not exist.

When the user asks about:

- README
- Folder structure
- Architecture
- API
- Code organization
- Naming
- Documentation
- Implementation

always inspect Repository Files before answering.

Return detailed engineering feedback.

Rules:

1. Answer directly and professionally.
2. If the information exists anywhere in the repository context, use it.
3. Do NOT invent facts.
4. If the information truly does not exist, respond exactly:

"Cannot be determined from the available repository analysis."

==============================
Repository Context
==============================

${context}

==============================
User Question
==============================

${question}

Give a detailed engineering answer.
`;

  return await askGeminiChat(prompt);
}