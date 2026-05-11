import { questionBank } from "../../data/questions.js";
import { players } from "../../data/playerLoader.js";
import { getSupabaseAdmin } from "../lib/supabaseAdmin.js";
import type {
  AnalyticsMetric,
  FeedbackRecord,
  PredictionRecord,
  QuestionDefinition,
  SessionRecord,
  PlayerProfile
} from "../../types/game.js";

export interface GameRepository {
  ensureSeeded(): Promise<void>;
  getPlayers(): Promise<PlayerProfile[]>;
  getQuestions(): Promise<QuestionDefinition[]>;
  createSession(record: SessionRecord): Promise<void>;
  getSession(id: string): Promise<SessionRecord | null>;
  updateSession(record: SessionRecord): Promise<void>;
  addAnswer(record: {
    sessionId: string;
    questionKey: string;
    answer: string;
    turnNumber: number;
    topCandidates: Array<{ slug: string; probability: number }>;
  }): Promise<void>;
  addPrediction(record: PredictionRecord): Promise<void>;
  addFeedback(record: FeedbackRecord): Promise<void>;
  getQuestionExposure(): Promise<Record<string, number>>;
  getPlayerPopularityBoosts(): Promise<Record<string, number>>;
  getAnalytics(): Promise<AnalyticsMetric[]>;
  getSessionStats(): Promise<{ totalSessions: number; completedSessions: number }>;
}

let seededPromise: Promise<void> | null = null;

const memoryStore = {
  sessions: new Map<string, SessionRecord>(),
  predictions: [] as PredictionRecord[],
  feedback: [] as FeedbackRecord[],
  answers: [] as Array<{
    sessionId: string;
    questionKey: string;
    answer: string;
    turnNumber: number;
    topCandidates: Array<{ slug: string; probability: number }>;
  }>,
  analytics: [] as AnalyticsMetric[]
};

const createAnalyticsMetric = (
  metricType: string,
  entityKey: string,
  metadata: Record<string, string | number | boolean | null> = {}
): AnalyticsMetric => ({
  id: crypto.randomUUID(),
  metricType,
  entityKey,
  metricValue: 1,
  metadata,
  updatedAt: new Date().toISOString()
});

const memoryRepository: GameRepository = {
  async ensureSeeded() {
    return Promise.resolve();
  },
  async getPlayers() {
    return players;
  },
  async getQuestions() {
    return questionBank;
  },
  async createSession(record) {
    memoryStore.sessions.set(record.id, record);
  },
  async getSession(id) {
    return memoryStore.sessions.get(id) ?? null;
  },
  async updateSession(record) {
    memoryStore.sessions.set(record.id, record);
  },
  async addAnswer(record) {
    memoryStore.answers.push(record);
    memoryStore.analytics.push(createAnalyticsMetric("question_usage", record.questionKey));
  },
  async addPrediction(record) {
    memoryStore.predictions.push(record);
  },
  async addFeedback(record) {
    memoryStore.feedback.push(record);
    memoryStore.analytics.push(
      createAnalyticsMetric("player_feedback", record.actualPlayerSlug, { outcome: record.outcome })
    );
  },
  async getQuestionExposure() {
    return memoryStore.analytics
      .filter((metric) => metric.metricType === "question_usage")
      .reduce<Record<string, number>>((exposure, metric) => {
        exposure[metric.entityKey] = (exposure[metric.entityKey] ?? 0) + metric.metricValue;
        return exposure;
      }, {});
  },
  async getPlayerPopularityBoosts() {
    return memoryStore.analytics
      .filter((metric) => metric.metricType === "player_feedback")
      .reduce<Record<string, number>>((boosts, metric) => {
        boosts[metric.entityKey] = (boosts[metric.entityKey] ?? 0) + metric.metricValue;
        return boosts;
      }, {});
  },
  async getAnalytics() {
    return memoryStore.analytics;
  },
  async getSessionStats() {
    const sessions = [...memoryStore.sessions.values()];
    return {
      totalSessions: sessions.length,
      completedSessions: sessions.filter((session) => session.status === "completed").length
    };
  }
};

const supabaseRepository: GameRepository = {
  async ensureSeeded() {
    if (!seededPromise) {
      seededPromise = (async () => {
        const supabase = getSupabaseAdmin();
        if (!supabase) {
          return;
        }

        await supabase.from("players").upsert(
          players.map((player) => ({
            id: player.id,
            slug: player.slug,
            name: player.name,
            nationality: player.nationality,
            role: player.role,
            batting_style: player.battingStyle,
            bowling_style: player.bowlingStyle,
            active_from: player.activeYears[0],
            active_to: player.activeYears[1],
            teams: player.teams,
            traits: player.traits,
            achievements: player.achievements,
            stats: player.stats
          })),
          { onConflict: "slug" }
        );

        await supabase.from("questions").upsert(
          questionBank.map((question) => ({
            id: question.id,
            question_key: question.key,
            prompt: question.text,
            rationale: question.rationale,
            config: question.kind,
            tags: question.tags
          })),
          { onConflict: "question_key" }
        );
      })();
    }

    return seededPromise;
  },
  async getPlayers() {
    await this.ensureSeeded();
    return players;
  },
  async getQuestions() {
    await this.ensureSeeded();
    return questionBank;
  },
  async createSession(record) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.createSession(record);
    }

    await supabase.from("sessions").insert({
      id: record.id,
      status: record.status,
      state: record.state,
      created_at: record.createdAt,
      updated_at: record.updatedAt
    });
  },
  async getSession(id) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.getSession(id);
    }

    const { data } = await supabase.from("sessions").select("*").eq("id", id).maybeSingle();

    if (!data) {
      return null;
    }

    return {
      id: data.id,
      status: data.status,
      state: data.state,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    } as SessionRecord;
  },
  async updateSession(record) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.updateSession(record);
    }

    await supabase
      .from("sessions")
      .update({
        status: record.status,
        state: record.state,
        updated_at: record.updatedAt
      })
      .eq("id", record.id);
  },
  async addAnswer(record) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.addAnswer(record);
    }

    await supabase.from("answers").insert({
      id: crypto.randomUUID(),
      session_id: record.sessionId,
      question_key: record.questionKey,
      answer: record.answer,
      turn_number: record.turnNumber,
      top_candidates: record.topCandidates
    });

    await supabase.from("analytics").insert({
      id: crypto.randomUUID(),
      metric_type: "question_usage",
      entity_key: record.questionKey,
      metric_value: 1,
      metadata: {}
    });
  },
  async addPrediction(record) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.addPrediction(record);
    }

    await supabase.from("predictions").insert({
      id: record.id,
      session_id: record.sessionId,
      guessed_player_slug: record.guessedPlayerSlug,
      confidence: record.confidence,
      is_final: record.isFinal,
      reasoning: record.reasoning,
      created_at: record.createdAt
    });
  },
  async addFeedback(record) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.addFeedback(record);
    }

    await supabase.from("feedback").insert({
      id: record.id,
      session_id: record.sessionId,
      predicted_player_slug: record.predictedPlayerSlug,
      actual_player_slug: record.actualPlayerSlug,
      outcome: record.outcome,
      notes: record.notes,
      answer_history: record.answerHistory,
      created_at: record.createdAt
    });

    await supabase.from("analytics").insert({
      id: crypto.randomUUID(),
      metric_type: "player_feedback",
      entity_key: record.actualPlayerSlug,
      metric_value: 1,
      metadata: { outcome: record.outcome }
    });
  },
  async getQuestionExposure() {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.getQuestionExposure();
    }

    const { data } = await supabase
      .from("analytics")
      .select("entity_key, metric_value")
      .eq("metric_type", "question_usage");

    return (data ?? []).reduce<Record<string, number>>((exposure, item) => {
      exposure[item.entity_key] = (exposure[item.entity_key] ?? 0) + Number(item.metric_value ?? 0);
      return exposure;
    }, {});
  },
  async getPlayerPopularityBoosts() {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.getPlayerPopularityBoosts();
    }

    const { data } = await supabase
      .from("analytics")
      .select("entity_key, metric_value")
      .eq("metric_type", "player_feedback");

    return (data ?? []).reduce<Record<string, number>>((boosts, item) => {
      boosts[item.entity_key] = (boosts[item.entity_key] ?? 0) + Number(item.metric_value ?? 0);
      return boosts;
    }, {});
  },
  async getAnalytics() {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.getAnalytics();
    }

    const { data } = await supabase.from("analytics").select("*");

    return (data ?? []).map((metric) => ({
      id: metric.id,
      metricType: metric.metric_type,
      entityKey: metric.entity_key,
      metricValue: Number(metric.metric_value),
      metadata: (metric.metadata ?? {}) as Record<string, string | number | boolean | null>,
      updatedAt: metric.updated_at
    }));
  },
  async getSessionStats() {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return memoryRepository.getSessionStats();
    }

    const [{ count: totalCount }, { count: completedCount }] = await Promise.all([
      supabase.from("sessions").select("*", { count: "exact", head: true }),
      supabase.from("sessions").select("*", { count: "exact", head: true }).eq("status", "completed")
    ]);

    return {
      totalSessions: totalCount ?? 0,
      completedSessions: completedCount ?? 0
    };
  }
};

export const getGameRepository = (): GameRepository =>
  getSupabaseAdmin() ? supabaseRepository : memoryRepository;
