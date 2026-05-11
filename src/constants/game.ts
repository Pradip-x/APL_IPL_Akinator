import type { SupportedAnswer } from "../types/game.js";

export const MAX_QUESTIONS = 12;
export const FINAL_CONFIDENCE_THRESHOLD = 0.62;
export const STRONG_LEAD_MARGIN = 0.18;
export const MIN_PROBABILITY_FLOOR = 0.0005;
export const ANALYTICS_LOOKBACK = 25;

export const SUPPORTED_ANSWERS: SupportedAnswer[] = ["yes", "no", "maybe", "dont_know"];

export const ANSWER_LABELS: Record<SupportedAnswer, string> = {
  yes: "Yes",
  no: "No",
  maybe: "Maybe",
  dont_know: "Don't Know"
};

