import type { CandidateScore, PlayerProfile } from "../types/game.js";

export const getRankedCandidates = (
  probabilities: Record<string, number>,
  players: PlayerProfile[],
  limit = 5
): CandidateScore[] =>
  players
    .map((player) => ({
      slug: player.slug,
      name: player.name,
      probability: probabilities[player.slug] ?? 0
    }))
    .sort((left, right) => right.probability - left.probability)
    .slice(0, limit);

export const getConfidence = (probabilities: Record<string, number>): number =>
  Object.values(probabilities).sort((left, right) => right - left)[0] ?? 0;

