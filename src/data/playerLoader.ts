import rawPlayers from "../data/players.json" with { type: "json" };
import type { PlayerProfile, PlayerTrait, RawPlayerRecord } from "../types/game.js";

const PLAYER_TRAITS: PlayerTrait[] = [
  "captain",
  "finisher",
  "death_bowler",
  "powerplay_bowler",
  "left_handed",
  "right_handed",
  "opener",
  "middle_order",
  "spinner",
  "fast_bowler",
  "wicketkeeper",
  "aggressive_batter",
  "anchor_batter",
  "retired",
  "current_player",
  "orange_cap",
  "purple_cap",
  "overseas",
  "all_rounder",
  "explosive_batter",
  "economical_bowler",
  "yorker_specialist",
  "mystery_spinner",
  "clutch_player",
  "playoff_performer",
  "title_winner",
  "ipl_hundred",
  "left_arm_pacer",
  "leg_spinner",
  "off_spinner"
];

const normalizeTeamLookup = (teams: string[]): Record<string, boolean> =>
  teams.reduce<Record<string, boolean>>((lookup, team) => {
    lookup[team] = true;
    return lookup;
  }, {});

const inferBowlingFamily = (style: string): "pace" | "spin" | "none" => {
  const lowerStyle = style.toLowerCase();

  if (lowerStyle.includes("none")) {
    return "none";
  }

  if (
    lowerStyle.includes("legbreak") ||
    lowerStyle.includes("offbreak") ||
    lowerStyle.includes("orthodox") ||
    lowerStyle.includes("spin") ||
    lowerStyle.includes("googly") ||
    lowerStyle.includes("wrist")
  ) {
    return "spin";
  }

  return "pace";
};

export const players: PlayerProfile[] = (rawPlayers as RawPlayerRecord[]).map((player) => {
  const traitLookup = PLAYER_TRAITS.reduce<Record<PlayerTrait, boolean>>(
    (lookup, trait) => {
      lookup[trait] = player.traits.includes(trait);
      return lookup;
    },
    {} as Record<PlayerTrait, boolean>
  );

  return {
    ...player,
    derived: {
      battingHand: player.battingStyle.toLowerCase().includes("left") ? "left" : "right",
      bowlingFamily: inferBowlingFamily(player.bowlingStyle),
      traits: traitLookup,
      teams: normalizeTeamLookup(player.teams)
    }
  };
});

export const playerIndex = players.reduce<Record<string, PlayerProfile>>((lookup, player) => {
  lookup[player.slug] = player;
  return lookup;
}, {});

