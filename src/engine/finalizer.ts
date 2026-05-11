import { FINAL_CONFIDENCE_THRESHOLD, MAX_QUESTIONS, STRONG_LEAD_MARGIN } from "../constants/game.js";

export const shouldFinalizeGuess = (
  turn: number,
  confidence: number,
  leadMargin: number
): boolean => {
  if (turn >= MAX_QUESTIONS) {
    return true;
  }

  if (confidence >= FINAL_CONFIDENCE_THRESHOLD) {
    return true;
  }

  if (turn >= 8 && leadMargin >= STRONG_LEAD_MARGIN) {
    return true;
  }

  return turn >= MAX_QUESTIONS - 1 && confidence >= 0.45;
};

