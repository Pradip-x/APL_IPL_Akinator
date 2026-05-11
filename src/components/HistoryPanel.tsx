import { ANSWER_LABELS } from "@/constants/game";
import type { SupportedAnswer } from "@/types/game";

interface HistoryPanelProps {
  answers: Array<{ question: string; answer: SupportedAnswer }>;
}

export const HistoryPanel = ({ answers }: HistoryPanelProps) => (
  <div className="panel pitch-outline p-5">
    <div className="mb-4">
      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Answer Trail</p>
      <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.16em] text-white">Question History</h3>
    </div>
    {answers.length === 0 ? (
      <p className="text-sm text-slate-400">Your answers will accumulate here as the engine learns.</p>
    ) : (
      <div className="space-y-3">
        {answers.map((entry, index) => (
          <div key={`${entry.question}-${index}`} className="rounded-2xl border border-white/10 bg-black/15 p-3">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-500">Q{index + 1}</div>
            <div className="mt-1 text-sm text-white">{entry.question}</div>
            <div className="mt-2 inline-flex rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
              {ANSWER_LABELS[entry.answer]}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);


