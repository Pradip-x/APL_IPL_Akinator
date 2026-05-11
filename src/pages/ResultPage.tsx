import { useState } from "react";
import { Link } from "react-router-dom";
import { playerIndex, players } from "@/data/playerLoader";
import { apiClient } from "@/services/apiClient";
import { useGameStore } from "@/store/useGameStore";
import { ResultCard } from "@/components/ResultCard";

export const ResultPage = () => {
  const { finalGuess, sessionId } = useGameStore();
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [actualPlayerSlug, setActualPlayerSlug] = useState("");
  const [notes, setNotes] = useState("");

  const submitFeedback = async (outcome: "correct" | "incorrect"): Promise<void> => {
    if (!finalGuess || !sessionId) {
      return;
    }

    if (outcome === "incorrect" && !actualPlayerSlug) {
      setStatus("error");
      return;
    }

    try {
      setStatus("submitting");
      await apiClient.submitFeedback({
        sessionId,
        predictedPlayerSlug: finalGuess.playerSlug,
        actualPlayerSlug: outcome === "correct" ? finalGuess.playerSlug : actualPlayerSlug,
        outcome,
        notes
      });
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <ResultCard guess={finalGuess} />
      <div className="space-y-6">
        <div className="panel pitch-outline p-6">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Feedback Loop</p>
            <h2 className="mt-2 font-display text-3xl uppercase tracking-[0.16em] text-white">
              Train the Engine
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-300">
            If the guess missed, tell the system the correct player so the learning layer can strengthen future priors and analytics.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void submitFeedback("correct")}
              className="rounded-full bg-teal-400 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-stadium-900"
            >
              Guess Was Correct
            </button>
            <button
              type="button"
              onClick={() => void submitFeedback("incorrect")}
              className="rounded-full border border-rose-400/30 bg-rose-400/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-rose-100"
            >
              Guess Was Wrong
            </button>
          </div>
          <div className="mt-6 space-y-3">
            <label className="block text-sm text-slate-300">
              Correct Player
              <select
                value={actualPlayerSlug}
                onChange={(event) => setActualPlayerSlug(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-teal-400/40"
              >
                <option value="">Select the actual player</option>
                {players.map((player) => (
                  <option key={player.slug} value={player.slug}>
                    {player.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-slate-300">
              Optional Notes
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-teal-400/40"
                placeholder="Example: I answered maybe to opener because he changed positions across seasons."
              />
            </label>
          </div>
          {status === "submitted" ? (
            <div className="mt-4 rounded-2xl border border-teal-400/20 bg-teal-400/10 px-4 py-3 text-sm text-teal-100">
              Feedback stored. Future sessions will incorporate this correction signal.
            </div>
          ) : null}
          {status === "error" ? (
            <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              Provide the correct player before submitting an incorrect guess.
            </div>
          ) : null}
        </div>
        <div className="panel pitch-outline p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Session Output</p>
          <div className="mt-3 text-sm leading-7 text-slate-300">
            <div>Predicted player: {finalGuess ? playerIndex[finalGuess.playerSlug]?.name : "Unavailable"}</div>
            <div>Confidence: {finalGuess ? `${(finalGuess.confidence * 100).toFixed(1)}%` : "Unavailable"}</div>
            <div>Question cap respected: {finalGuess ? "Yes" : "No session loaded"}</div>
          </div>
          <Link
            to="/play"
            className="mt-6 inline-flex rounded-full bg-accent-gold px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-stadium-900"
          >
            Play Again
          </Link>
        </div>
      </div>
    </section>
  );
};


