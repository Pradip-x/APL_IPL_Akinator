import type { PlayerProfile, QuestionDefinition } from "../types/game.js";

const includesNormalized = (value: string, expected: string): boolean =>
  value.toLowerCase().includes(expected.toLowerCase());

export const evaluateQuestionCompatibility = (
  player: PlayerProfile,
  question: QuestionDefinition
): number => {
  const questionKind = question.kind;

  switch (questionKind.type) {
    case "trait":
      return player.derived.traits[questionKind.trait] ? 1 : 0;
    case "team":
      return player.derived.teams[questionKind.teamCode] ? 1 : 0;
    case "role":
      return player.role === questionKind.role ? 1 : 0;
    case "nationality":
      return player.nationality === questionKind.nationality ? 1 : 0;
    case "battingHand":
      return player.derived.battingHand === questionKind.hand ? 1 : 0;
    case "bowlingFamily":
      return player.derived.bowlingFamily === questionKind.family ? 1 : 0;
    case "bowlingStyleIncludes":
      return includesNormalized(player.bowlingStyle, questionKind.value) ? 1 : 0;
    case "statGte":
      return player.stats[questionKind.field] >= questionKind.value ? 1 : 0;
    case "activeFromLte":
      return player.activeYears[0] <= questionKind.year ? 1 : 0;
    case "activeToGte":
      return player.activeYears[1] >= questionKind.year ? 1 : 0;
    case "achievementIncludes":
      return player.achievements.some((achievement) => includesNormalized(achievement, questionKind.value)) ? 1 : 0;
    case "nameIncludes":
      return includesNormalized(player.name, questionKind.value) ? 1 : 0;
    default:
      return 0;
  }
};
