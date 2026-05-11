import { AnswerButtons } from "@/components/AnswerButtons";
import { CandidateRanking } from "@/components/CandidateRanking";
import { ChatWindow } from "@/components/ChatWindow";
import { ConfidenceMeter } from "@/components/ConfidenceMeter";
import { HistoryPanel } from "@/components/HistoryPanel";
import { QuestionCard } from "@/components/QuestionCard";
import { SessionProgress } from "@/components/SessionProgress";
import { useGameSession } from "@/hooks/useGameSession";
import { useGameStore } from "@/store/useGameStore";

export const PlayPage = () => {
  const { isBusy, error, answerQuestion } = useGameSession();
  const {
    currentQuestion,
    topCandidates,
    confidence,
    turn,
    maxQuestions,
    messages,
    answerHistory
  } = useGameStore();

  return (
    <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
      <div className="space-y-6">
        <SessionProgress turn={turn} maxQuestions={maxQuestions} />
        <QuestionCard question={currentQuestion} />
        <div className="panel pitch-outline p-5">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Your Response</p>
            <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.16em] text-white">Answer Panel</h3>
          </div>
          <AnswerButtons onAnswer={answerQuestion} disabled={!currentQuestion || isBusy} />
          {error ? (
            <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              {error}
            </div>
          ) : null}
        </div>
        <HistoryPanel answers={answerHistory} />
      </div>
      <div className="space-y-6">
        <ConfidenceMeter confidence={confidence} playerName={topCandidates[0]?.name} />
        <CandidateRanking candidates={topCandidates} />
        <ChatWindow messages={messages} busy={isBusy} />
      </div>
    </section>
  );
};


