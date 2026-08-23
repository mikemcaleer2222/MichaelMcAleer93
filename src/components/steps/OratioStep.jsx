import StepShell from "../StepShell";

export default function OratioStep({ passage, onComplete }) {
  return (
    <StepShell
      icon="🍷"
      title="Oratio — Fermenting the Juice into Sweet Wine"
      monkIntro="The crushed grapes are poured into oak barrels now, beloved, where the Holy Spirit works in secret, turning juice into wine. Let us speak with the Lord about what has been pressed out of us."
      passageRef={passage.reference}
      stepId="oratio"
      timerSeconds={5 * 60}
      timerLabel="Prayer silence"
      journalPrompt="Now, dear soul, let your own heart ferment in the Lord's presence. What rises in you as you speak with Him? Share your prayer if you wish…"
      onComplete={onComplete}
    >
      <div className="bg-gradient-to-b from-purple-50 to-white border border-purple-100 rounded-2xl p-6 md:p-8 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-purple-700/70 mb-4">
          🍷 A Prayer from the Barrel
        </p>
        <p className="text-stone-700 text-sm md:text-base leading-loose whitespace-pre-line">
          {passage.oratio.prayer}
        </p>
      </div>
    </StepShell>
  );
}
