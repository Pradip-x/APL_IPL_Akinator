import type { FinalGuess, PlayerProfile, QuestionDefinition, SessionState } from "../types/game.js";

const describePlayerCore = (player: PlayerProfile): string => {
  const fragments = [
    player.nationality,
    player.role,
    player.derived.traits.opener ? "top-order" : player.derived.traits.middle_order ? "middle-order" : undefined,
    player.derived.traits.finisher ? "finisher" : undefined
  ].filter(Boolean);

  return fragments.join(" ");
};

export const buildFinalGuess = (
  player: PlayerProfile,
  confidence: number,
  state: SessionState,
  questionLookup: Record<string, QuestionDefinition>
): FinalGuess => {
  const matchedSignals = state.answerHistory
    .filter((entry) => {
      const question = questionLookup[entry.questionKey];
      if (!question) {
        return false;
      }

      if (entry.answer === "dont_know") {
        return false;
      }

      return entry.answer === "yes" || entry.answer === "maybe";
    })
    .slice(-3)
    .map((entry) => entry.questionText);

  return {
    playerSlug: player.slug,
    confidence,
    reasoning: [
      `The probability mass converged most strongly on ${player.name}.`,
      `Profile match: ${describePlayerCore(player)}.`,
      ...(matchedSignals.length > 0 ? [`High-signal answers matched: ${matchedSignals.join("; ")}.`] : []),
      `The engine maintained a soft candidate pool across ${state.turn} questions before crossing the guess threshold.`
    ]
  };
};

