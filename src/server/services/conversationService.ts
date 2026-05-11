import { hasGeminiConfig, serverEnv } from "../lib/env.js";
import type { CandidateScore, FinalGuess, QuestionDefinition } from "../../types/game.js";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const callGemini = async (prompt: string): Promise<string | null> => {
  if (!hasGeminiConfig) {
    return null;
  }

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${serverEnv.GEMINI_API_KEY}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 180
      }
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? null;
};

export const buildQuestionPrompt = async (
  question: QuestionDefinition,
  topCandidates: CandidateScore[],
  turn: number
): Promise<string> => {
  const fallback = `Question ${turn}: ${question.text}`;
  const topNames = topCandidates.map((candidate) => candidate.name).join(", ");
  const polished = await callGemini(
    [
      "Rephrase the question below for a premium IPL guessing game.",
      "Do not change its meaning.",
      "Do not mention probability or hidden logic.",
      `Question: ${question.text}`,
      `Context: likely players currently include ${topNames}.`,
      "Return one short line only."
    ].join("\n")
  );

  return polished ?? fallback;
};

export const buildFinalNarration = async (
  guess: FinalGuess,
  playerName: string
): Promise<string> => {
  const fallback = `My best guess is ${playerName} with ${(guess.confidence * 100).toFixed(1)}% confidence.`;
  const polished = await callGemini(
    [
      "Write a concise reveal line for an IPL player guessing engine.",
      "You are not deciding the guess, only phrasing it.",
      `Player: ${playerName}`,
      `Confidence: ${(guess.confidence * 100).toFixed(1)}%`,
      `Reasoning bullets: ${guess.reasoning.join(" | ")}`,
      "Return 1-2 sentences."
    ].join("\n")
  );

  return polished ?? fallback;
};

