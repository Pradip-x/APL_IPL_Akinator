import { describe, expect, it } from "vitest";
import { players } from "../data/playerLoader.js";
import { getQuestionByKey } from "../engine/sessionSelector.js";
import { buildInitialProbabilityMap, updateProbabilitiesForAnswer } from "../engine/probabilityEngine.js";

describe("probabilityEngine", () => {
  it("boosts overseas players after a yes answer to the overseas question", () => {
    const initial = buildInitialProbabilityMap(players, {});
    const state = {
      sessionId: "test-session",
      seed: 1,
      turn: 1,
      maxQuestions: 12,
      askedQuestionKeys: [],
      currentQuestionKey: "trait-overseas",
      probabilities: initial,
      answerHistory: [],
      finalGuess: null
    };
    const question = getQuestionByKey("trait-overseas");

    expect(question).toBeDefined();

    const updated = updateProbabilitiesForAnswer(state, players, question!, "yes");

    expect(updated["ab-de-villiers"]).toBeGreaterThan(initial["ab-de-villiers"]);
    expect(updated["virat-kohli"]).toBeLessThan(initial["virat-kohli"]);
  });
});

