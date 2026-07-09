export function buildRepositoryPrompt(context: any) {
  return `
You are a Senior Staff Software Engineer performing a repository audit.

Analyze this repository.

Return ONLY valid JSON.

The JSON schema is:

{
  "summary": "",
  "score": 0,
  "complexity": "",
  "architecture": "",
  "strengths": [],
  "weaknesses": [],
  "security": [],
  "performance": [],
  "recommendations": []
}

Repository Context:

${JSON.stringify(context, null, 2)}
`;
}