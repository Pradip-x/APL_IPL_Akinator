import { MIN_PROBABILITY_FLOOR } from "../constants/game.js";
import { clamp, normalizeDistribution } from "../lib/math.js";
import type { PlayerProfile, QuestionDefinition, SessionState, SupportedAnswer } from "../types/game.js";
import { evaluateQuestionCompatibility } from "../engine/questionEvaluator.js";

const answerDirectionMap: Record<SupportedAnswer, number> = {
  yes: 1,
  no: -1,
  maybe: 0.35,
  dont_know: 0
};

const answerStrengthMap: Record<SupportedAnswer, number> = {
  yes: 2.1,
  no: 2.1,
  maybe: 0.9,
  dont_know: 0.08
};

const buildNormalizedProbabilities = (weights: Record<string, number>): Record<string, number> =>
  normalizeDistribution(weights, MIN_PROBABILITY_FLOOR);

export const buildInitialProbabilityMap = (
  players: PlayerProfile[],
  popularityBoosts: Record<string, number>
): Record<string, number> => {
  const weights = players.reduce<Record<string, number>>((distribution, player) => {
    const boost = clamp(popularityBoosts[player.slug] ?? 0, 0, 12);
    distribution[player.slug] = 1 + boost * 0.035;
    return distribution;
  }, {});

  return buildNormalizedProbabilities(weights);
};

export const updateProbabilitiesForAnswer = (
  state: SessionState,
  players: PlayerProfile[],
  question: QuestionDefinition,
  answer: SupportedAnswer
): Record<string, number> => {
  const direction = answerDirectionMap[answer];
  const strength = answerStrengthMap[answer];
  const nextWeights = players.reduce<Record<string, number>>((distribution, player) => {
    const compatibility = evaluateQuestionCompatibility(player, question);
    const centeredCompatibility = compatibility - 0.5;
    const neutralDamping = answer === "dont_know" ? 1 - Math.abs(centeredCompatibility) * 0.06 : 1;
    const multiplier = Math.exp(direction * strength * centeredCompatibility) * neutralDamping;
    distribution[player.slug] = Math.max(
      MIN_PROBABILITY_FLOOR,
      (state.probabilities[player.slug] ?? MIN_PROBABILITY_FLOOR) * multiplier
    );
    return distribution;
  }, {});

  return buildNormalizedProbabilities(nextWeights);
};
