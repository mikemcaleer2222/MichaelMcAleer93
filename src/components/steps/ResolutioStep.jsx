import StepShell from "../StepShell";

export default function ResolutioStep({ passage, onComplete }) {
  return (
    <StepShell
      icon="🍾"
      title="Resolutio — Making the Wine Fruitful in Life"
      monkIntro="The wine is bottled now, beloved, and carried out of the monastery gate into the world, to bring joy and nourishment. What will you carry with you?"
      passageRef={passage.reference}
      stepId="resolutio"
      journalPrompt="What resolution does the Divine Vintner invite you to make, so this sacred wine bears abundant fruit in your life? Tell me yours, and I will remember you in my prayers at the monastery."
      onComplete={onComplete}
      continueLabel="Seal the Bottle →"
    >
      <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
          🍾 Brother Vintner&rsquo;s Own Resolution
        </p>
        <p className="text-stone-700 text-sm md:text-base leading-relaxed">
          {passage.resolutio.resolution}
        </p>
      </div>
    </StepShell>
  );
}
