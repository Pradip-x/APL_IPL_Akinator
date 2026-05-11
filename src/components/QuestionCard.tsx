import { motion } from "framer-motion";
import type { QuestionDefinition } from "@/types/game";

interface QuestionCardProps {
  question: QuestionDefinition | null;
}

export const QuestionCard = ({ question }: QuestionCardProps) => (
  <motion.section
    key={question?.key ?? "empty-question"}
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className="panel pitch-outline p-6"
  >
    <div className="mb-4 inline-flex rounded-full border border-accent-gold/20 bg-accent-gold/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-accent-gold">
      Adaptive Question
    </div>
    <h2 className="font-display text-4xl uppercase leading-none tracking-[0.12em] text-white sm:text-5xl">
      {question?.text ?? "Waiting for the next high-entropy question..."}
    </h2>
    <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
      The reasoning layer is selecting the next attribute split based on live uncertainty reduction.
    </p>
  </motion.section>
);


