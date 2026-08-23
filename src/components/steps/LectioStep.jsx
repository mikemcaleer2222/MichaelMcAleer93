import StepShell from "../StepShell";

export default function LectioStep({ passage, onComplete }) {
  return (
    <StepShell
      icon="🍇"
      title="Lectio — Picking the Grapes with Care"
      monkIntro="First we walk the rows of the vineyard at dawn, beloved, selecting only the ripest clusters. Come, let us read slowly, three times over, and let no word fall unnoticed to the ground."
      passageRef={passage.reference}
      stepId="lectio"
      timerSeconds={3 * 60}
      timerLabel="Reading silence"
      journalPrompt="Which word or phrase, my child, catches the morning light for you like a perfect grape ready for the basket?"
      onComplete={onComplete}
    >
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
          {passage.reference} · {passage.translation}
        </p>
        <div className="flex flex-col gap-4 mt-4">
          {[1, 2, 3].map((reading) => (
            <blockquote
              key={reading}
              className="text-stone-800 text-lg md:text-xl leading-relaxed font-light italic"
            >
              <span className="block text-[10px] not-italic uppercase tracking-widest text-purple-700/70 mb-1">
                Reading {reading}
              </span>
              &ldquo;{passage.text}&rdquo;
            </blockquote>
          ))}
        </div>
        {passage.theme && (
          <span className="mt-4 inline-block text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
            {passage.theme}
          </span>
        )}
      </div>

      <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-4">
          🍇 Inspecting the Grapes — Word Study
        </p>
        <div className="flex flex-col gap-4">
          {passage.wordStudy.map((w) => (
            <div key={w.word} className="border-l-2 border-purple-200 pl-4">
              <p className="text-base md:text-lg">
                <span className="font-medium text-stone-800">{w.word}</span>{" "}
                <span className="text-stone-400 text-sm">
                  ({w.language} · {w.transliteration})
                </span>
              </p>
              <p className="text-sm text-purple-800 mt-0.5">{w.meaning}</p>
              <p className="text-sm text-stone-500 mt-1 leading-relaxed">{w.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-stone-100">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
            ✨ Sparkling Grapes
          </p>
          <div className="flex flex-wrap gap-2">
            {passage.sparklingWords.map((w) => (
              <span
                key={w}
                className="text-sm bg-amber-50 text-amber-800 border border-amber-100 px-3 py-1 rounded-full italic"
              >
                &ldquo;{w}&rdquo;
              </span>
            ))}
          </div>
        </div>
      </div>
    </StepShell>
  );
}
