import { ANSWER_LABELS, SUPPORTED_ANSWERS } from "@/constants/game";
import type { SupportedAnswer } from "@/types/game";

interface AnswerButtonsProps {
  onAnswer: (answer: SupportedAnswer) => void;
  disabled?: boolean;
}

const answerStyles: Record<SupportedAnswer, string> = {
  yes: "from-teal-400/30 to-teal-500/10 border-teal-400/30",
  no: "from-rose-400/30 to-rose-500/10 border-rose-400/30",
  maybe: "from-amber-400/30 to-amber-500/10 border-amber-400/30",
  dont_know: "from-slate-300/10 to-white/5 border-white/10"
};

export const AnswerButtons = ({
  onAnswer,
  disabled
}: AnswerButtonsProps) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {SUPPORTED_ANSWERS.map((answer) => (
      <button
        key={answer}
        type="button"
        onClick={() => onAnswer(answer)}
        disabled={disabled}
        className={`rounded-2xl border bg-gradient-to-br px-4 py-4 text-left transition hover:-translate-y-0.5 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 ${answerStyles[answer]}`}
      >
        <div className="font-display text-2xl uppercase tracking-[0.16em] text-white">{ANSWER_LABELS[answer]}</div>
        <div className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-300">
          {answer === "yes" && "Strong positive evidence"}
          {answer === "no" && "Strong negative evidence"}
          {answer === "maybe" && "Weak partial evidence"}
          {answer === "dont_know" && "Near-neutral evidence"}
        </div>
      </button>
    ))}
  </div>
);


