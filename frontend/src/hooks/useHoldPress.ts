import { useRef, useState, useCallback } from 'react';

export const useHoldPress = (
  onComplete: () => void,
  durationMs = 3000,
  intervalMs = 50
) => {
  const [progress, setProgress] = useState(0);
  const timer   = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsed = useRef(0);

  const startHold = useCallback(() => {
    elapsed.current = 0;
    timer.current = setInterval(() => {
      elapsed.current += intervalMs;
      const pct = Math.min(elapsed.current / durationMs, 1);
      setProgress(pct);
      if (pct >= 1) {
        clearInterval(timer.current!);
        setProgress(0);
        onComplete();
      }
    }, intervalMs);
  }, [onComplete, durationMs, intervalMs]);

  const cancelHold = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    setProgress(0);
    elapsed.current = 0;
  }, []);

  return { progress, startHold, cancelHold };
};
