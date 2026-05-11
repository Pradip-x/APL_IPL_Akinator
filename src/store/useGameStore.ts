import { create } from "zustand";
import type {
  CandidateScore,
  FinalGuess,
  QuestionDefinition,
  SupportedAnswer
} from "@/types/game";

export interface GameMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

interface GameStoreState {
  sessionId: string | null;
  currentQuestion: QuestionDefinition | null;
  topCandidates: CandidateScore[];
  confidence: number;
  turn: number;
  maxQuestions: number;
  finalGuess: FinalGuess | null;
  isBootstrapping: boolean;
  isSubmitting: boolean;
  error: string | null;
  messages: GameMessage[];
  answerHistory: Array<{ question: string; answer: SupportedAnswer }>;
  soundEnabled: boolean;
  setBootstrapping: (value: boolean) => void;
  setSubmitting: (value: boolean) => void;
  setError: (value: string | null) => void;
  hydrateFromResponse: (payload: {
    sessionId: string;
    question: QuestionDefinition | null;
    message: string;
    topCandidates: CandidateScore[];
    confidence: number;
    turn: number;
    maxQuestions: number;
    finalGuess: FinalGuess | null;
  }) => void;
  pushUserAnswer: (answer: SupportedAnswer, label: string) => void;
  reset: () => void;
  toggleSound: () => void;
}

const initialState = {
  sessionId: null,
  currentQuestion: null,
  topCandidates: [],
  confidence: 0,
  turn: 0,
  maxQuestions: 12,
  finalGuess: null,
  isBootstrapping: false,
  isSubmitting: false,
  error: null,
  messages: [] as GameMessage[],
  answerHistory: [] as Array<{ question: string; answer: SupportedAnswer }>,
  soundEnabled: true
};

export const useGameStore = create<GameStoreState>((set) => ({
  ...initialState,
  setBootstrapping: (value) => set({ isBootstrapping: value }),
  setSubmitting: (value) => set({ isSubmitting: value }),
  setError: (value) => set({ error: value }),
  hydrateFromResponse: (payload) =>
    set((state) => ({
      sessionId: payload.sessionId,
      currentQuestion: payload.question,
      topCandidates: payload.topCandidates,
      confidence: payload.confidence,
      turn: payload.turn,
      maxQuestions: payload.maxQuestions,
      finalGuess: payload.finalGuess,
      error: null,
      messages: [
        ...state.messages.filter((message, index, messages) => {
          const isDuplicate = messages[index + 1]?.text === message.text && messages[index + 1]?.role === message.role;
          return !isDuplicate;
        }),
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: payload.message
        }
      ]
    })),
  pushUserAnswer: (answer, label) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: crypto.randomUUID(),
          role: "user",
          text: label
        }
      ],
      answerHistory: state.currentQuestion
        ? [...state.answerHistory, { question: state.currentQuestion.text, answer }]
        : state.answerHistory
    })),
  reset: () => set(initialState),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled }))
}));

