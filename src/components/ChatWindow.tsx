import { motion } from "framer-motion";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import type { GameMessage } from "@/store/useGameStore";

interface ChatWindowProps {
  messages: GameMessage[];
  busy: boolean;
}

export const ChatWindow = ({ messages, busy }: ChatWindowProps) => (
  <div className="panel pitch-outline flex h-full min-h-[420px] flex-col p-5">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Conversation Layer</p>
        <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.16em] text-white">
          Match Feed
        </h3>
      </div>
    </div>
    <div className="flex-1 space-y-3 overflow-y-auto pr-1">
      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-slate-400">
          The conversational layer will narrate each question and reveal.
        </div>
      ) : (
        messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, x: message.role === "assistant" ? -10 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6 ${
              message.role === "assistant"
                ? "bg-white/8 text-slate-100"
                : "ml-auto bg-accent-gold/15 text-accent-gold"
            }`}
          >
            {message.text}
          </motion.div>
        ))
      )}
      {busy ? <LoadingSpinner /> : null}
    </div>
  </div>
);


