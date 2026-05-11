import { Link } from "react-router-dom";
import { playerIndex } from "@/data/playerLoader";
import type { FinalGuess } from "@/types/game";

interface ResultCardProps {
  guess: FinalGuess | null;
}

export const ResultCard = ({ guess }: ResultCardProps) => {
  if (!guess) {
    return (
      <div className="panel pitch-outline p-8 text-center">
        <p className="text-sm text-slate-400">No final prediction is available yet.</p>
        <Link
          to="/play"
          className="mt-5 inline-flex rounded-full bg-accent-gold px-5 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-stadium-900"
        >
          Start Playing
        </Link>
      </div>
    );
  }

  const player = playerIndex[guess.playerSlug];

  return (
    <div className="panel pitch-outline overflow-hidden p-8">
      <div className="mb-4 inline-flex rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-teal-200">
        Final Prediction
      </div>
      <h1 className="font-display text-5xl uppercase tracking-[0.14em] text-white sm:text-6xl">
        {player?.name ?? guess.playerSlug}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
        Confidence: {(guess.confidence * 100).toFixed(1)}%. The statistical engine reached the reveal threshold after soft filtering rather than hard elimination.
      </p>
      <div className="mt-6 space-y-3">
        {guess.reasoning.map((line) => (
          <div key={line} className="rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm text-slate-200">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};


