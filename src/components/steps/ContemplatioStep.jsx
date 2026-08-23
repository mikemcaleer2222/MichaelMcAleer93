import StepShell from "../StepShell";

export default function ContemplatioStep({ passage, onComplete }) {
  return (
    <StepShell
      icon="🍷"
      title="Contemplatio — Tasting the Goodness of the Lord"
      monkIntro="At last the barrel is opened, dear soul. We pour a small taste and let the wine rest on the tongue. There is nothing left to do now but receive."
      passageRef={passage.reference}
      stepId="contemplatio"
      timerSeconds={5 * 60}
      timerLabel="Contemplative silence"
      journalPrompt="Close your eyes for a moment, beloved, and simply taste… What sweetness does the Lord place upon your soul right now? There is no need to speak — only to receive. If you are moved, you may write a word or two below."
      onComplete={onComplete}
    >
      <div className="bg-gradient-to-b from-amber-50 to-white border border-amber-100 rounded-2xl p-6 md:p-8 shadow-sm text-center">
        <p className="text-xs uppercase tracking-widest text-amber-700/70 mb-4">
          🍷 The First Taste
        </p>
        <p className="text-stone-700 text-base md:text-lg leading-relaxed italic font-light max-w-md mx-auto">
          {passage.contemplatio.reflection}
        </p>
      </div>
    </StepShell>
  );
}
