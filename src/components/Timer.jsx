import { useTimer } from "../hooks/useTimer";

const CIRCUMFERENCE = 2 * Math.PI * 54;

export default function Timer({ seconds, onFinish }) {
  const { display, progress, running, finished, start, pause, reset } =
    useTimer(seconds);

  if (finished && onFinish) onFinish();

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-stone-200"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className="text-purple-800 transition-all duration-1000"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-light tracking-widest text-stone-700">
          {display}
        </span>
      </div>

      <div className="flex gap-3">
        {!running ? (
          <button
            onClick={start}
            className="px-5 py-2 rounded-full bg-purple-800 text-purple-50 text-sm tracking-wider hover:bg-purple-900 transition-colors"
          >
            {progress === 0 ? "Begin" : "Resume"}
          </button>
        ) : (
          <button
            onClick={pause}
            className="px-5 py-2 rounded-full border border-stone-400 text-stone-600 text-sm tracking-wider hover:bg-stone-100 transition-colors"
          >
            Pause
          </button>
        )}
        <button
          onClick={() => reset(seconds)}
          className="px-5 py-2 rounded-full border border-stone-300 text-stone-500 text-sm tracking-wider hover:bg-stone-100 transition-colors"
        >
          Reset
        </button>
      </div>

      {finished && (
        <p className="text-sm text-purple-800 italic animate-pulse">
          Time complete — rest in the silence.
        </p>
      )}
    </div>
  );
}
