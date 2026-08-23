import StepShell from "../StepShell";

export default function MeditatioStep({ passage, onComplete }) {
  return (
    <StepShell
      icon="🍇"
      title="Meditatio — Squeezing Every Drop of Juice"
      monkIntro="Now we carry the grapes to the press and squeeze with all our strength, dear soul — no drop must be lost. Let us see what the Lord would say to us through this word."
      passageRef={passage.reference}
      stepId="meditatio"
      timerSeconds={6 * 60}
      timerLabel="Meditation silence"
      journalPrompt={passage.meditatio.prompt}
      onComplete={onComplete}
    >
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
          {passage.reference}
        </p>
        <blockquote className="text-stone-700 text-base md:text-lg leading-relaxed font-light italic">
          &ldquo;{passage.text}&rdquo;
        </blockquote>
      </div>

      <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
          🍷 At the Press
        </p>
        <p className="text-stone-700 text-sm md:text-base leading-relaxed">
          {passage.meditatio.commentary}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <p className="text-sm text-purple-800 leading-relaxed">
            {passage.meditatio.lordQuestion1}
          </p>
          <p className="text-sm text-purple-800 leading-relaxed">
            {passage.meditatio.lordQuestion2}
          </p>
        </div>
      </div>
    </StepShell>
  );
}
