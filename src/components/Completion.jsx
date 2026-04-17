export default function Completion({ passage, onRestart }) {
  return (
    <div className="flex flex-col items-center gap-8 text-center py-8">
      <div className="text-5xl">✦</div>
      <div>
        <h2 className="text-2xl md:text-3xl font-light tracking-wide text-stone-800 mb-3">
          Your Lectio Divina is complete.
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-md mx-auto">
          Go now with the word God has given you today. Carry it through the
          hours and let it continue its work in silence.
        </p>
      </div>

      {passage && (
        <div className="bg-stone-50 border border-stone-200 rounded-2xl px-6 py-4 max-w-sm">
          <p className="text-stone-600 text-sm italic leading-relaxed">
            "{passage.text.length > 120
              ? passage.text.slice(0, 120) + "…"
              : passage.text}"
          </p>
          <p className="text-stone-400 text-xs mt-2">— {passage.reference}</p>
        </div>
      )}

      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={onRestart}
          className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-600 text-sm tracking-wider hover:bg-stone-100 transition-colors"
        >
          Begin Again
        </button>
      </div>

      <p className="text-stone-300 text-xs tracking-widest uppercase">
        Pax et Bonum
      </p>
    </div>
  );
}
