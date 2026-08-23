import Timer from "./Timer";
import Journal from "./Journal";

export default function StepShell({
  icon,
  title,
  monkIntro,
  children,
  timerSeconds,
  timerLabel,
  journalPrompt,
  passageRef,
  stepId,
  onComplete,
  continueLabel = "Continue →",
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <span className="text-3xl" aria-hidden="true">
          {icon}
        </span>
        <h2 className="mt-2 text-xl md:text-2xl font-light tracking-wide text-stone-800">
          {title}
        </h2>
        {monkIntro && (
          <p className="mt-3 text-sm text-purple-800/80 italic max-w-lg mx-auto leading-relaxed">
            {monkIntro}
          </p>
        )}
      </div>

      {children}

      {timerSeconds != null && (
        <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs uppercase tracking-widest text-stone-400">
              {timerLabel}
            </p>
            <Timer seconds={timerSeconds} />
          </div>
        </div>
      )}

      {journalPrompt && (
        <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
          <p className="text-stone-600 text-sm mb-4 font-medium">{journalPrompt}</p>
          <Journal passageRef={passageRef} stepId={stepId} />
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-full bg-purple-900 text-purple-50 text-sm tracking-wider hover:bg-purple-950 transition-colors"
        >
          {continueLabel}
        </button>
      </div>
    </div>
  );
}
