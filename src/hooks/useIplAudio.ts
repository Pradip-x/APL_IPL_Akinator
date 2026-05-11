import { useCallback, useRef } from "react";

const playTone = (context: AudioContext, frequency: number, duration: number, gainValue: number): void => {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;
  gain.gain.value = gainValue;

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start();
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.stop(context.currentTime + duration);
};

export const useIplAudio = (enabled: boolean) => {
  const contextRef = useRef<AudioContext | null>(null);

  const ensureContext = (): AudioContext | null => {
    if (!enabled || typeof window === "undefined") {
      return null;
    }

    if (!contextRef.current) {
      contextRef.current = new window.AudioContext();
    }

    return contextRef.current;
  };

  const playAnswerCue = useCallback(() => {
    const context = ensureContext();
    if (!context) {
      return;
    }

    playTone(context, 220, 0.08, 0.12);
    window.setTimeout(() => playTone(context, 420, 0.12, 0.1), 60);
  }, [enabled]);

  const playRevealCue = useCallback(() => {
    const context = ensureContext();
    if (!context) {
      return;
    }

    playTone(context, 260, 0.08, 0.1);
    window.setTimeout(() => playTone(context, 390, 0.1, 0.12), 70);
    window.setTimeout(() => playTone(context, 520, 0.16, 0.14), 130);
  }, [enabled]);

  return { playAnswerCue, playRevealCue };
};

