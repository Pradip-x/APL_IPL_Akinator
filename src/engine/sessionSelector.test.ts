import { describe, expect, it } from "vitest";
import { players } from "@/data/playerLoader";
import { buildInitialProbabilityMap } from "@/engine/probabilityEngine";
import { selectBestQuestion } from "@/engine/sessionSelector";

describe("sessionSelector", () => {
  it("never returns an already asked question", () => {
    const probabilities = buildInitialProbabilityMap(players, {});
    const question = selectBestQuestion({
      askedQuestionKeys: ["trait-overseas", "trait-captain"],
      probabilities,
      players,
      seed: 42,
      questionExposure: {}
    });

    expect(question.key).not.toBe("trait-overseas");
    expect(question.key).not.toBe("trait-captain");
  });
});

