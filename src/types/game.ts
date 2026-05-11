export type SupportedAnswer = "yes" | "no" | "maybe" | "dont_know";

export type PlayerTrait =
  | "captain"
  | "finisher"
  | "death_bowler"
  | "powerplay_bowler"
  | "left_handed"
  | "right_handed"
  | "opener"
  | "middle_order"
  | "spinner"
  | "fast_bowler"
  | "wicketkeeper"
  | "aggressive_batter"
  | "anchor_batter"
  | "retired"
  | "current_player"
  | "orange_cap"
  | "purple_cap"
  | "overseas"
  | "all_rounder"
  | "explosive_batter"
  | "economical_bowler"
  | "yorker_specialist"
  | "mystery_spinner"
  | "clutch_player"
  | "playoff_performer"
  | "title_winner"
  | "ipl_hundred"
  | "left_arm_pacer"
  | "leg_spinner"
  | "off_spinner";

export type PlayerRole =
  | "batter"
  | "bowler"
  | "all-rounder"
  | "wicketkeeper-batter";

export type BowlingFamily = "pace" | "spin" | "none";

export type StatField =
  | "titles"
  | "orangeCaps"
  | "purpleCaps"
  | "hundreds"
  | "runs"
  | "wickets";

export type QuestionKind =
  | { type: "trait"; trait: PlayerTrait }
  | { type: "team"; teamCode: string }
  | { type: "role"; role: PlayerRole }
  | { type: "nationality"; nationality: string }
  | { type: "battingHand"; hand: "left" | "right" }
  | { type: "bowlingFamily"; family: BowlingFamily }
  | { type: "bowlingStyleIncludes"; value: string }
  | { type: "statGte"; field: StatField; value: number }
  | { type: "activeFromLte"; year: number }
  | { type: "activeToGte"; year: number }
  | { type: "achievementIncludes"; value: string }
  | { type: "nameIncludes"; value: string };

export interface RawPlayerRecord {
  id: string;
  slug: string;
  name: string;
  nationality: string;
  battingStyle: string;
  bowlingStyle: string;
  role: PlayerRole;
  activeYears: [number, number];
  teams: string[];
  traits: PlayerTrait[];
  achievements: string[];
  stats: {
    titles: number;
    orangeCaps: number;
    purpleCaps: number;
    hundreds: number;
    runs: number;
    wickets: number;
  };
}

export interface PlayerProfile extends RawPlayerRecord {
  derived: {
    battingHand: "left" | "right";
    bowlingFamily: BowlingFamily;
    traits: Record<PlayerTrait, boolean>;
    teams: Record<string, boolean>;
  };
}

export interface QuestionDefinition {
  id: string;
  key: string;
  text: string;
  rationale: string;
  kind: QuestionKind;
  tags: string[];
}

export interface CandidateScore {
  slug: string;
  name: string;
  probability: number;
}

export interface AnswerHistoryItem {
  questionKey: string;
  questionText: string;
  answer: SupportedAnswer;
  turn: number;
}

export interface SessionState {
  sessionId: string;
  seed: number;
  turn: number;
  maxQuestions: number;
  askedQuestionKeys: string[];
  currentQuestionKey: string | null;
  probabilities: Record<string, number>;
  answerHistory: AnswerHistoryItem[];
  finalGuess: FinalGuess | null;
}

export interface FinalGuess {
  playerSlug: string;
  confidence: number;
  reasoning: string[];
}

export interface StartSessionResponse {
  sessionId: string;
  message: string;
  question: QuestionDefinition;
  topCandidates: CandidateScore[];
  confidence: number;
  turn: number;
  maxQuestions: number;
}

export interface SubmitAnswerResponse {
  sessionId: string;
  message: string;
  question: QuestionDefinition | null;
  topCandidates: CandidateScore[];
  confidence: number;
  turn: number;
  maxQuestions: number;
  finalGuess: FinalGuess | null;
}

export interface TopCandidatesResponse {
  sessionId: string;
  topCandidates: CandidateScore[];
  confidence: number;
  turn: number;
  maxQuestions: number;
}

export interface AnalyticsSummaryResponse {
  totalSessions: number;
  completedSessions: number;
  feedbackCount: number;
  correctionRate: number;
  questionExposure: Array<{ questionKey: string; count: number }>;
  popularCorrections: Array<{ playerSlug: string; count: number }>;
}

export interface FeedbackPayload {
  sessionId: string;
  predictedPlayerSlug: string;
  actualPlayerSlug: string;
  outcome: "correct" | "incorrect";
  notes?: string;
}

export interface SessionRecord {
  id: string;
  status: "active" | "completed";
  state: SessionState;
  createdAt: string;
  updatedAt: string;
}

export interface PredictionRecord {
  id: string;
  sessionId: string;
  guessedPlayerSlug: string;
  confidence: number;
  isFinal: boolean;
  reasoning: string[];
  createdAt: string;
}

export interface FeedbackRecord {
  id: string;
  sessionId: string;
  predictedPlayerSlug: string;
  actualPlayerSlug: string;
  outcome: "correct" | "incorrect";
  notes: string;
  answerHistory: AnswerHistoryItem[];
  createdAt: string;
}

export interface AnalyticsMetric {
  id: string;
  metricType: string;
  entityKey: string;
  metricValue: number;
  metadata: Record<string, string | number | boolean | null>;
  updatedAt: string;
}
