export const AboutPage = () => (
  <section className="grid gap-6 lg:grid-cols-2">
    <div className="panel pitch-outline p-8">
      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Architecture</p>
      <h1 className="mt-2 font-display text-5xl uppercase tracking-[0.12em] text-white">
        Statistical Core
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
        <p>
          The logic layer owns candidate priors, posterior updates, entropy scoring, ranking, confidence thresholds, and the learning loop. It never delegates player selection to the language model.
        </p>
        <p>
          Every unused question is scored by expected information gain over the live probability distribution. Answers update all candidates with soft evidence, so unlikely names shrink but rarely collapse to zero too early.
        </p>
        <p>
          Feedback is stored with the question path and final correction so the engine can bias future priors and measure question exposure over time.
        </p>
      </div>
    </div>
    <div className="space-y-6">
      <div className="panel pitch-outline p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Conversational Layer</p>
        <h2 className="mt-2 font-display text-4xl uppercase tracking-[0.14em] text-white">Gemini Scope</h2>
        <div className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
          <p>Gemini only polishes the question phrasing, reveal text, and explanation tone.</p>
          <p>Gemini does not choose the next question, update probabilities, or rank players.</p>
          <p>If Gemini is unavailable, the app falls back to deterministic local narration.</p>
        </div>
      </div>
      <div className="panel pitch-outline p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Stack</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
          {[
            "Vite + React + TypeScript",
            "TailwindCSS + Framer Motion",
            "Zustand state",
            "Next-style API handlers",
            "Supabase persistence",
            "Vercel deployment"
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-black/15 px-4 py-3">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);


