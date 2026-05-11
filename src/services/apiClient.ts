import type {
  AnalyticsSummaryResponse,
  FeedbackPayload,
  StartSessionResponse,
  SubmitAnswerResponse,
  TopCandidatesResponse,
  SupportedAnswer
} from "@/types/game";

const request = async <T>(input: RequestInfo, init?: RequestInit): Promise<T> => {
  const response = await fetch(input, {
    headers: {
      "Content-Type": "application/json"
    },
    ...init
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Request failed.");
  }

  return (await response.json()) as T;
};

export const apiClient = {
  startSession: (): Promise<StartSessionResponse> =>
    request("/api/session/start", {
      method: "POST"
    }),
  submitAnswer: (sessionId: string, answer: SupportedAnswer): Promise<SubmitAnswerResponse> =>
    request("/api/session/answer", {
      method: "POST",
      body: JSON.stringify({ sessionId, answer })
    }),
  getCurrentQuestion: (sessionId: string): Promise<SubmitAnswerResponse> =>
    request(`/api/session/next-question?sessionId=${sessionId}`),
  getTopCandidates: (sessionId: string): Promise<TopCandidatesResponse> =>
    request(`/api/session/candidates?sessionId=${sessionId}`),
  getFinalGuess: (sessionId: string): Promise<SubmitAnswerResponse> =>
    request(`/api/session/final-guess?sessionId=${sessionId}`),
  submitFeedback: (payload: FeedbackPayload): Promise<{ success: true }> =>
    request("/api/feedback/submit", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  getAnalytics: (): Promise<AnalyticsSummaryResponse> => request("/api/analytics")
};

