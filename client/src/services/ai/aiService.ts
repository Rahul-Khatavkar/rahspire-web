import type { GenerationRequest, GenerationResult } from "@services/ai/types";

const API_URL = import.meta.env.VITE_API_URL;

export async function generateContent(
  request: GenerationRequest,
): Promise<GenerationResult> {
  try {
    const response = await fetch(`${API_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: buildPrompt(request),
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      return {
        status: "error",
        message:
          data.error ||
          "The AI service is currently unavailable. Please try again.",
      };
    }

    if (typeof data.data !== "string" || !data.data.trim()) {
      return {
        status: "error",
        message: "The AI service returned an empty response. Please try again.",
      };
    }

    const outputs = parseOutputs(data.data);

    if (outputs.length === 0) {
      return {
        status: "error",
        message: "The AI service returned an invalid response. Please try again.",
      };
    }

    return {
      status: "success",
      outputs,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to connect to the AI service. Please try again.",
    };
  }
}

function buildPrompt(request: GenerationRequest): string {
  const options = request.options ?? {};

  return `
You are Rahspire's AI content generator.

Create original ${request.toolId.replace(/-/g, " ")} content.

Main input:
${request.input}

${Object.entries(options)
  .map(([key, value]) => `${key}: ${value}`)
  .join("\n")}

Rules:
- Generate actual content, not an explanation of the input.
- Do not simply repeat or paraphrase the user's input.
- Make each option meaningfully different.
- Follow the requested tone, platform, audience, length, keywords, and call to action.
- Never invent specific facts that the user did not provide.
- If information is missing, write naturally without placeholders.
- Do not add headings, titles, labels, or text such as "Option 1" or "Option 2".
- Number each generated option sequentially as 1., 2., 3., etc. on its own line. Do not add any other headings or labels.
- Do not add markdown separators such as "***" or "---".
- Do not invent an extra CTA, question, engagement prompt, or closing statement unless the user provided one in the Call to Action field.
`;
}

function parseOutputs(data: unknown): string[] {
  if (typeof data !== "string") {
    return [];
  }

  return data
    .split(/\n(?=\s*\d+[.)]\s*)/)
    .map((item) => item.replace(/^\s*\d+[.)]\s*/, "").trim())
    .filter(Boolean);
}