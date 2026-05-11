import { ANALYTICS_LOOKBACK } from "@/constants/game";
import { questionBank } from "@/data/questions";
import { computeInformationGain } from "@/engine/entropyEngine";
import { seededUnit } from "@/lib/random";
import type { PlayerProfile, QuestionDefinition } from "@/types/game";

interface SelectionInput {
  askedQuestionKeys: string[];
  probabilities: Record<string, number>;
  players: PlayerProfile[];
  seed: number;
  questionExposure: Record<string, number>;
}

const questionLookup = questionBank.reduce<Record<string, QuestionDefinition>>((lookup, question) => {
  lookup[question.key] = question;
  return lookup;
}, {});

export const getQuestionByKey = (key: string): QuestionDefinition | undefined => questionLookup[key];

export const selectBestQuestion = ({
  askedQuestionKeys,
  probabilities,
  players,
  seed,
  questionExposure
}: SelectionInput): QuestionDefinition => {
  const lastQuestionTags = askedQuestionKeys.length > 0 ? getQuestionByKey(askedQuestionKeys.at(-1) ?? "")?.tags ?? [] : [];

  const rankedQuestion = questionBank
    .filter((question) => !askedQuestionKeys.includes(question.key))
    .map((question) => {
      const informationGain = computeInformationGain(probabilities, players, question);
      const exposureCount = questionExposure[question.key] ?? 0;
      const exposurePenalty = 1 / (1 + Math.min(ANALYTICS_LOOKBACK, exposureCount) * 0.04);
      const diversityFactor = 0.985 + seededUnit(seed, question.key) * 0.03;
      const recentTagPenalty = question.tags.some((tag) => lastQuestionTags.includes(tag)) ? 0.93 : 1;

      return {
        question,
        score: informationGain * exposurePenalty * diversityFactor * recentTagPenalty
      };
    })
    .sort((left, right) => right.score - left.score)[0];

  return rankedQuestion.question;
};

