import { useGameStore } from "@/store/useGameStore";

export const SoundToggle = () => {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);

  return (
    <button
      type="button"
      onClick={toggleSound}
      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-200 transition hover:bg-white/10"
    >
      {soundEnabled ? "Sound On" : "Sound Off"}
    </button>
  );
};


