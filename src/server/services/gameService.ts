import { MAX_QUESTIONS } from "../../constants/game.js";
import { questionBank } from "../../data/questions.js";
import { playerIndex } from "../../data/playerLoader.js";
import { buildFinalGuess } from "../../engine/reasoning.js";
import { shouldFinalizeGuess } from "../../engine/finalizer.js";
import { buildInitialProbabilityMap, updateProbabilitiesForAnswer } from "../../engine/probabilityEngine.js";
import { getConfidence, getRankedCandidates } from "../../engine/ranking.js";
import { getQuestionByKey, selectBestQuestion } from "../../engine/sessionSelector.js";
import { createSeed } from "../../lib/random.js";
import { getGameRepository } from "../repositories/gameRepository.js";
import { buildFinalNarration, buildQuestionPrompt } from "./conversationService.js";
import type {
  FeedbackPayload,
  FeedbackRecord,
  SessionRecord,
  SessionState,
  StartSessionResponse,
  SubmitAnswerResponse,
  SupportedAnswer,
  TopCandidatesResponse,
  AnalyticsSummaryResponse
} from "../../types/game.js";

const questionLookup = questionBank.reduce<Record<string, (typeof questionBank)[number]>>((lookup, question) => {
  lookup[question.key] = question;
  return lookup;
}, {});

const buildSessionRecord = (state: SessionState): SessionRecord => {
  const timestamp = new Date().toISOString();

  return {
    id: state.sessionId,
    status: state.finalGuess ? "completed" : "active",
    state,
    createdAt: timestamp,
    updatedAt: timestamp
  };
};

export const startSession = async (): Promise<StartSessionResponse> => {
  const repository = getGameRepository();
  await repository.ensureSeeded();
  const [players, exposure, popularityBoosts] = await Promise.all([
    repository.getPlayers(),
    repository.getQuestionExposure(),
    repository.getPlayerPopularityBoosts()
  ]);

  const sessionId = crypto.randomUUID();
  const seed = createSeed();
  const probabilities = buildInitialProbabilityMap(players, popularityBoosts);
  const firstQuestion = selectBestQuestion({
    askedQuestionKeys: [],
    probabilities,
    players,
    seed,
    questionExposure: exposure
  });
  const topCandidates = getRankedCandidates(probabilities, players);
  const state: SessionState = {
    sessionId,
    seed,
    turn: 1,
    maxQuestions: MAX_QUESTIONS,
    askedQuestionKeys: [firstQuestion.key],
    currentQuestionKey: firstQuestion.key,
    probabilities,
    answerHistory: [],
    finalGuess: null
  };

  await repository.createSession(buildSessionRecord(state));

  return {
    sessionId,
    message: await buildQuestionPrompt(firstQuestion, topCandidates, 1),
    question: firstQuestion,
    topCandidates,
    confidence: getConfidence(probabilities),
    turn: 1,
    maxQuestions: MAX_QUESTIONS
  };
};

const persistSession = async (record: SessionRecord): Promise<void> => {
  const repository = getGameRepository();
  const nextRecord: SessionRecord = {
    ...record,
    updatedAt: new Date().toISOString(),
    status: record.state.finalGuess ? "completed" : "active"
  };
  await repository.updateSession(nextRecord);
};

export const submitAnswer = async (
  sessionId: string,
  answer: SupportedAnswer
): Promise<SubmitAnswerResponse> => {
  const repository = getGameRepository();
  await repository.ensureSeeded();
  const [players, exposure, session] = await Promise.all([
    repository.getPlayers(),
    repository.getQuestionExposure(),
    repository.getSession(sessionId)
  ]);

  if (!session) {
    throw new Error("Session not found.");
  }

  if (!session.state.currentQuestionKey) {
    throw new Error("No active question for this session.");
  }

  const currentQuestion = getQuestionByKey(session.state.currentQuestionKey);
  if (!currentQuestion) {
    throw new Error("Question not found.");
  }

  const updatedProbabilities = updateProbabilitiesForAnswer(session.state, players, currentQuestion, answer);
  const nextTurn = session.state.turn + 1;
  const topCandidates = getRankedCandidates(updatedProbabilities, players);
  const confidence = topCandidates[0]?.probability ?? 0;
  const leadMargin = confidence - (topCandidates[1]?.probability ?? 0);

  const nextState: SessionState = {
    ...session.state,
    turn: nextTurn,
    probabilities: updatedProbabilities,
    answerHistory: [
      ...session.state.answerHistory,
      {
        questionKey: currentQuestion.key,
        questionText: currentQuestion.text,
        answer,
        turn: session.state.turn
      }
    ],
    currentQuestionKey: null
  };

  await repository.addAnswer({
    sessionId,
    questionKey: currentQuestion.key,
    answer,
    turnNumber: session.state.turn,
    topCandidates: topCandidates.map((candidate) => ({
      slug: candidate.slug,
      probability: candidate.probability
    }))
  });

  if (shouldFinalizeGuess(nextTurn - 1, confidence, leadMargin)) {
    const guessedPlayer = playerIndex[topCandidates[0].slug];
    const finalGuess = buildFinalGuess(guessedPlayer, confidence, nextState, questionLookup);
    const finalizedState: SessionState = {
      ...nextState,
      finalGuess
    };
    const sessionRecord: SessionRecord = {
      ...session,
      state: finalizedState,
      status: "completed",
      updatedAt: new Date().toISOString()
    };

    await repository.addPrediction({
      id: crypto.randomUUID(),
      sessionId,
      guessedPlayerSlug: finalGuess.playerSlug,
      confidence: finalGuess.confidence,
      isFinal: true,
      reasoning: finalGuess.reasoning,
      createdAt: new Date().toISOString()
    });

    await persistSession(sessionRecord);

    return {
      sessionId,
      message: await buildFinalNarration(finalGuess, guessedPlayer.name),
      question: null,
      topCandidates,
      confidence,
      turn: nextTurn - 1,
      maxQuestions: MAX_QUESTIONS,
      finalGuess
    };
  }

  const nextQuestion = selectBestQuestion({
    askedQuestionKeys: nextState.askedQuestionKeys,
    probabilities: updatedProbabilities,
    players,
    seed: nextState.seed,
    questionExposure: exposure
  });

  const progressedState: SessionState = {
    ...nextState,
    currentQuestionKey: nextQuestion.key,
    askedQuestionKeys: [...nextState.askedQuestionKeys, nextQuestion.key]
  };

  await persistSession({
    ...session,
    state: progressedState
  });

  return {
    sessionId,
    message: await buildQuestionPrompt(nextQuestion, topCandidates, nextTurn),
    question: nextQuestion,
    topCandidates,
    confidence,
    turn: nextTurn,
    maxQuestions: MAX_QUESTIONS,
    finalGuess: null
  };
};

export const getSessionCandidates = async (sessionId: string): Promise<TopCandidatesResponse> => {
  const repository = getGameRepository();
  const [players, session] = await Promise.all([repository.getPlayers(), repository.getSession(sessionId)]);

  if (!session) {
    throw new Error("Session not found.");
  }

  return {
    sessionId,
    topCandidates: getRankedCandidates(session.state.probabilities, players),
    confidence: getConfidence(session.state.probabilities),
    turn: session.state.turn,
    maxQuestions: session.state.maxQuestions
  };
};

export const getFinalGuess = async (sessionId: string): Promise<SubmitAnswerResponse> => {
  const repository = getGameRepository();
  const [players, session] = await Promise.all([repository.getPlayers(), repository.getSession(sessionId)]);

  if (!session) {
    throw new Error("Session not found.");
  }

  const topCandidates = getRankedCandidates(session.state.probabilities, players);
  const confidence = topCandidates[0]?.probability ?? 0;

  if (session.state.finalGuess) {
    const player = playerIndex[session.state.finalGuess.playerSlug];
    return {
      sessionId,
      message: await buildFinalNarration(session.state.finalGuess, player.name),
      question: null,
      topCandidates,
      confidence,
      turn: session.state.turn,
      maxQuestions: session.state.maxQuestions,
      finalGuess: session.state.finalGuess
    };
  }

  const guessedPlayer = playerIndex[topCandidates[0].slug];
  const finalGuess = buildFinalGuess(guessedPlayer, confidence, session.state, questionLookup);
  const finalizedState: SessionState = {
    ...session.state,
    finalGuess
  };

  await repository.addPrediction({
    id: crypto.randomUUID(),
    sessionId,
    guessedPlayerSlug: finalGuess.playerSlug,
    confidence: finalGuess.confidence,
    isFinal: true,
    reasoning: finalGuess.reasoning,
    createdAt: new Date().toISOString()
  });

  await persistSession({
    ...session,
    state: finalizedState,
    status: "completed"
  });

  return {
    sessionId,
    message: await buildFinalNarration(finalGuess, guessedPlayer.name),
    question: null,
    topCandidates,
    confidence,
    turn: session.state.turn,
    maxQuestions: session.state.maxQuestions,
    finalGuess
  };
};

export const getCurrentQuestion = async (sessionId: string): Promise<SubmitAnswerResponse> => {
  const repository = getGameRepository();
  const [players, session] = await Promise.all([repository.getPlayers(), repository.getSession(sessionId)]);

  if (!session) {
    throw new Error("Session not found.");
  }

  const topCandidates = getRankedCandidates(session.state.probabilities, players);
  const confidence = topCandidates[0]?.probability ?? 0;

  if (session.state.finalGuess) {
    const player = playerIndex[session.state.finalGuess.playerSlug];
    return {
      sessionId,
      message: await buildFinalNarration(session.state.finalGuess, player.name),
      question: null,
      topCandidates,
      confidence,
      turn: session.state.turn,
      maxQuestions: session.state.maxQuestions,
      finalGuess: session.state.finalGuess
    };
  }

  const currentQuestion = session.state.currentQuestionKey
    ? getQuestionByKey(session.state.currentQuestionKey) ?? null
    : null;

  if (!currentQuestion) {
    throw new Error("No current question available.");
  }

  return {
    sessionId,
    message: await buildQuestionPrompt(currentQuestion, topCandidates, session.state.turn),
    question: currentQuestion,
    topCandidates,
    confidence,
    turn: session.state.turn,
    maxQuestions: session.state.maxQuestions,
    finalGuess: null
  };
};

export const submitFeedback = async (payload: FeedbackPayload): Promise<{ success: true }> => {
  const repository = getGameRepository();
  const session = await repository.getSession(payload.sessionId);

  if (!session) {
    throw new Error("Session not found.");
  }

  const record: FeedbackRecord = {
    id: crypto.randomUUID(),
    sessionId: payload.sessionId,
    predictedPlayerSlug: payload.predictedPlayerSlug,
    actualPlayerSlug: payload.actualPlayerSlug,
    outcome: payload.outcome,
    notes: payload.notes ?? "",
    answerHistory: session.state.answerHistory,
    createdAt: new Date().toISOString()
  };

  await repository.addFeedback(record);

  return { success: true };
};

export const getAnalyticsSummary = async (): Promise<AnalyticsSummaryResponse> => {
  const repository = getGameRepository();
  const [analytics, questionExposureMap, playerCorrections, sessionStats] = await Promise.all([
    repository.getAnalytics(),
    repository.getQuestionExposure(),
    repository.getPlayerPopularityBoosts(),
    repository.getSessionStats()
  ]);
  const feedbackCount = analytics.filter((metric) => metric.metricType === "player_feedback").length;
  const incorrectCorrections = analytics.filter(
    (metric) => metric.metricType === "player_feedback" && metric.metadata.outcome === "incorrect"
  ).length;

  return {
    totalSessions: sessionStats.totalSessions,
    completedSessions: sessionStats.completedSessions,
    feedbackCount,
    correctionRate: feedbackCount === 0 ? 0 : incorrectCorrections / feedbackCount,
    questionExposure: Object.entries(questionExposureMap)
      .map(([questionKey, count]) => ({ questionKey, count }))
      .sort((left, right) => right.count - left.count)
      .slice(0, 10),
    popularCorrections: Object.entries(playerCorrections)
      .map(([playerSlug, count]) => ({ playerSlug, count }))
      .sort((left, right) => right.count - left.count)
      .slice(0, 10)
  };
};
