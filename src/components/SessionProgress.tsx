interface SessionProgressProps {
  turn: number;
  maxQuestions: number;
}

export const SessionProgress = ({ turn, maxQuestions }: SessionProgressProps) => {
  const progress = Math.min(100, (turn / maxQuestions) * 100);

  return (
    <div className="panel pitch-outline p-4">
      <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
        <span className="uppercase tracking-[0.24em]">Question Window</span>
        <span>
          {Math.min(turn, maxQuestions)} / {maxQuestions}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-gold via-orange-400 to-teal-300 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};


