
import { useEffect, useState } from "react";

interface GameProgress {
  completedPhases: number[];
  tokens: string[];
}

const STORAGE_KEY = "ninha-adventure-progress";

const INITIAL_PROGRESS: GameProgress = {
  completedPhases: [],
  tokens: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<GameProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return INITIAL_PROGRESS;

      const parsed = JSON.parse(saved);

      return {
        completedPhases: Array.isArray(parsed.completedPhases)
          ? parsed.completedPhases
          : [],
        tokens: Array.isArray(parsed.tokens)
          ? parsed.tokens
          : [],
      };
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  function completePhase(phaseId: number, token: string) {
    setProgress((current) => {
      if (current.completedPhases.includes(phaseId)) {
        return current;
      }

      return {
        completedPhases: [
          ...current.completedPhases,
          phaseId,
        ],
        tokens: current.tokens.includes(token)
          ? current.tokens
          : [...current.tokens, token],
      };
    });
  }

  function resetProgress() {
    setProgress({
      completedPhases: [],
      tokens: [],
    });
  }

  return {
    completedPhases: progress.completedPhases,
    tokens: progress.tokens,
    completePhase,
    resetProgress,
  };
}
