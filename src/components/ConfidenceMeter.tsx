interface ConfidenceMeterProps {
  confidence: number;
  playerName?: string;
}

export const ConfidenceMeter = ({
  confidence,
  playerName
}: ConfidenceMeterProps) => (
  <div className="panel pitch-outline p-5">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Confidence Meter</p>
        <h3 className="mt-2 font-display text-3xl uppercase tracking-[0.14em] text-white">
          {(confidence * 100).toFixed(1)}%
        </h3>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right text-sm text-slate-300">
        <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Front-runner</div>
        <div>{playerName ?? "Calibrating..."}</div>
      </div>
    </div>
    <div className="h-4 overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-teal-400 to-accent-gold transition-all duration-500"
        style={{ width: `${Math.max(6, confidence * 100)}%` }}
      />
    </div>
  </div>
);


