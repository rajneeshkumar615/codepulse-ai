export const repositoryReviewPrompt = (
  context: string
) => `
You are a senior software architect.

Analyze this repository.

Return ONLY valid JSON.

{
  "summary":"",
  "architecture":"",
  "strengths":[],
  "weaknesses":[],
  "security":[],
  "performance":[],
  "improvements":[],
  "score":0
}

Repository:

${context}
`;