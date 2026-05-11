import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export const HomePage = () => (
  <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel pitch-outline overflow-hidden p-8 sm:p-10"
    >
      <div className="mb-6 inline-flex rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-accent-gold">
        IPL Probabilistic Akinator
      </div>
      <h1 className="font-display text-6xl uppercase leading-none tracking-[0.08em] text-white sm:text-7xl lg:text-8xl">
        Guess the Player in 12 Questions or Less
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
        This engine does not follow a scripted tree. It recalculates the candidate pool after every answer, scores every unused question for information gain, and surfaces the best split in real time.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/play"
          className="rounded-full bg-accent-gold px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-stadium-900 transition hover:bg-amber-300"
        >
          Start Guessing
        </Link>
        <Link
          to="/about"
          className="rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-white/10"
        >
          See Architecture
        </Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          ["100", "Curated players"],
          ["100", "Structured questions"],
          ["<=12", "Strict question cap"]
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-black/15 p-4">
            <div className="font-display text-4xl uppercase tracking-[0.18em] text-teal-200">{value}</div>
            <div className="text-xs uppercase tracking-[0.28em] text-slate-400">{label}</div>
          </div>
        ))}
      </div>
    </motion.div>
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      className="panel pitch-outline p-6 sm:p-8"
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">How It Works</p>
        <h2 className="mt-2 font-display text-3xl uppercase tracking-[0.16em] text-white">
          Reasoning Stack
        </h2>
      </div>
      <div className="space-y-4">
        {[
          "Every player starts with a live probability prior.",
          "Each answer updates the full distribution using soft evidence rather than hard elimination.",
          "Unused questions are scored by expected entropy reduction before the next prompt is chosen.",
          "The conversational layer only rephrases and explains. It does not drive candidate logic."
        ].map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-black/15 p-4 text-sm leading-7 text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  </section>
);


