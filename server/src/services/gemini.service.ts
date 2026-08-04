import geminiClient from "../config/gemini.js";

export async function generateContent(prompt: string): Promise<string> {
  try {
    const response = await geminiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    return text;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to generate content from Gemini: ${reason}`);
  }
}