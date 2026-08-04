import type { Request, Response } from "express";
import { generateContent } from "../services/gemini.service.js";

interface GenerateContentRequestBody {
  prompt?: string;
}

export async function generateContentController(
  req: Request<unknown, unknown, GenerateContentRequestBody>,
  res: Response,
): Promise<void> {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
    res.status(400).json({
      error: "Prompt is required.",
    });
    return;
  }

  try {
    const data = await generateContent(prompt);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
  console.error("===== GEMINI ERROR =====");
  console.error(error);
  console.error("========================");

  const message =
    error instanceof Error ? error.message.toLowerCase() : "";

  let userMessage =
    "Something went wrong while generating your content. Please try again.";

  if (message.includes("429") || message.includes("resource_exhausted")) {
    userMessage =
      "The AI service has reached its usage limit. Please try again later.";
  } else if (message.includes("timeout")) {
    userMessage =
      "The request took too long. Please try again.";
  } else if (
    message.includes("network") ||
    message.includes("fetch") ||
    message.includes("failed to fetch")
  ) {
    userMessage =
      "Unable to connect to the AI service. Please check your internet connection and try again.";
  }

  res.status(500).json({
    success: false,
    error: userMessage,
  });
}
}