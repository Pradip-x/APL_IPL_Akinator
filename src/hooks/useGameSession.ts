import { useEffect, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { ANSWER_LABELS } from "@/constants/game";
import { useIplAudio } from "@/hooks/useIplAudio";
import { apiClient } from "@/services/apiClient";
import { useGameStore } from "@/store/useGameStore";
import type { SupportedAnswer } from "@/types/game";

export const useGameSession = () => {
  const navigate = useNavigate();
  const {
    sessionId,
    finalGuess,
    currentQuestion,
    isBootstrapping,
    isSubmitting,
    error,
    soundEnabled,
    setBootstrapping,
    setSubmitting,
    setError,
    hydrateFromResponse,
    pushUserAnswer
  } = useGameStore();
  const [isPending, startTransition] = useTransition();
  const { playAnswerCue, playRevealCue } = useIplAudio(soundEnabled);

  useEffect(() => {
    if (sessionId || isBootstrapping) {
      return;
    }

    setBootstrapping(true);
    apiClient
      .startSession()
      .then((payload) => {
        hydrateFromResponse({ ...payload, finalGuess: null });
      })
      .catch((requestError) => {
        setError(requestError instanceof Error ? requestError.message : "Could not start the session.");
      })
      .finally(() => {
        setBootstrapping(false);
      });
  }, [hydrateFromResponse, isBootstrapping, sessionId, setBootstrapping, setError]);

  useEffect(() => {
    if (!finalGuess) {
      return;
    }

    playRevealCue();
    navigate("/result");
  }, [finalGuess, navigate, playRevealCue]);

  const answerQuestion = (answer: SupportedAnswer): void => {
    if (!sessionId || !currentQuestion || isSubmitting) {
      return;
    }

    playAnswerCue();
    pushUserAnswer(answer, ANSWER_LABELS[answer]);
    setSubmitting(true);
    setError(null);

    startTransition(() => {
      apiClient
        .submitAnswer(sessionId, answer)
        .then((payload) => {
          hydrateFromResponse(payload);
        })
        .catch((requestError) => {
          setError(requestError instanceof Error ? requestError.message : "Could not submit the answer.");
        })
        .finally(() => {
          setSubmitting(false);
        });
    });
  };

  return {
    isBusy: isBootstrapping || isSubmitting || isPending,
    error,
    answerQuestion
  };
};

