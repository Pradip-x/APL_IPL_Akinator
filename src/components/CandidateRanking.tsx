import type { CandidateScore } from "@/types/game";

interface CandidateRankingProps {
  candidates: CandidateScore[];
}

export const CandidateRanking = ({ candidates }: CandidateRankingProps) => (
  <div className="panel pitch-outline p-5">
    <div className="mb-4">
      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Top 5 Candidates</p>
      <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.16em] text-white">
        Live Ranking
      </h3>
    </div>
    {candidates.length === 0 ? (
      <div className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-slate-400">
        Candidate pool will appear once the session starts.
      </div>
    ) : (
      <div className="space-y-3">
        {candidates.map((candidate, index) => (
          <div key={candidate.slug} className="rounded-2xl border border-white/10 bg-black/15 p-3">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-slate-200">
                  {index + 1}
                </span>
                <span className="font-medium text-white">{candidate.name}</span>
              </div>
              <span className="text-sm text-slate-300">{(candidate.probability * 100).toFixed(1)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-300 to-orange-400 transition-all duration-500"
                style={{ width: `${Math.max(3, candidate.probability * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);


