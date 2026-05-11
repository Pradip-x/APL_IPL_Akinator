import type { PlayerProfile, QuestionDefinition, SupportedAnswer } from "../types/game.js";
import { evaluateQuestionCompatibility } from "../engine/questionEvaluator.js";
import { normalizeDistribution, shannonEntropy } from "../lib/math.js";

const SUPPORTED_ANSWERS: SupportedAnswer[] = ["yes", "no", "maybe", "dont_know"];

const answerLikelihoodForCompatibility = (
  compatibility: number
): Record<SupportedAnswer, number> => {
  const certainty = Math.abs(compatibility - 0.5) * 2;
  const maybeMass = 0.14 + (1 - certainty) * 0.10;
  const dontKnowMass = 0.08 + (1 - certainty) * 0.06;
  const remainingMass = 1 - maybeMass - dontKnowMass;
  const yesMass = 0.04 + compatibility * remainingMass;
  const noMass = 0.04 + (1 - compatibility) * remainingMass;

  return normalizeDistribution({
    yes: yesMass,
    no: noMass,
    maybe: maybeMass,
    dont_know: dontKnowMass
  });
};

const posteriorEntropyForAnswer = (
  probabilities: Record<string, number>,
  players: PlayerProfile[],
  question: QuestionDefinition,
  answer: SupportedAnswer
): { probability: number; entropy: number } => {
  const weightedLikelihoods = players.map((player) => {
    const compatibility = evaluateQuestionCompatibility(player, question);
    const answerLikelihood = answerLikelihoodForCompatibility(compatibility)[answer];
    return {
      slug: player.slug,
      value: (probabilities[player.slug] ?? 0) * answerLikelihood
    };
  });

  const answerProbability = weightedLikelihoods.reduce((total, item) => total + item.value, 0);
  const posterior = normalizeDistribution(
    weightedLikelihoods.reduce<Record<string, number>>((distribution, item) => {
      distribution[item.slug] = item.value;
      return distribution;
    }, {})
  );

  return {
    probability: answerProbability,
    entropy: shannonEntropy(Object.values(posterior))
  };
};

export const computeInformationGain = (
  probabilities: Record<string, number>,
  players: PlayerProfile[],
  question: QuestionDefinition
): number => {
  const priorEntropy = shannonEntropy(Object.values(probabilities));
  const expectedEntropy = SUPPORTED_ANSWERS.reduce((total, answer) => {
    const posterior = posteriorEntropyForAnswer(probabilities, players, question, answer);
    return total + posterior.probability * posterior.entropy;
  }, 0);

  return priorEntropy - expectedEntropy;
};

