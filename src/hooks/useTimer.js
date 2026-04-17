import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer(initialSeconds) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    setRunning(true);
    setFinished(false);
  }, []);

  const pause = useCallback(() => setRunning(false), []);

  const reset = useCallback(
    (secs = initialSeconds) => {
      setRunning(false);
      setFinished(false);
      setSecondsLeft(secs);
    },
    [initialSeconds]
  );

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const progress = 1 - secondsLeft / initialSeconds;

  return { display, progress, running, finished, start, pause, reset, secondsLeft };
}
