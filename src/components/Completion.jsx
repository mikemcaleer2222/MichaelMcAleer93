import { useState } from "react";

export default function Completion({ passage, onRestart, onOpenAnotherBottle }) {
  const [blessed, setBlessed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 text-center py-8">
      <div className="text-5xl" aria-hidden="true">
        🍇🍷
      </div>
      <div>
        <h2 className="text-2xl md:text-3xl font-light tracking-wide text-stone-800 mb-3">
          The grapes have become wine.
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-md mx-auto">
          The word has become prayer, and the prayer has become life. Go now,
          beloved, and carry this bottle out into the world.
        </p>
      </div>

      {passage && (
        <div className="bg-stone-50 border border-stone-200 rounded-2xl px-6 py-4 max-w-sm">
          <p className="text-stone-600 text-sm italic leading-relaxed">
            &ldquo;{passage.text.length > 120
              ? passage.text.slice(0, 120) + "…"
              : passage.text}&rdquo;
          </p>
          <p className="text-stone-400 text-xs mt-2">— {passage.reference}</p>
        </div>
      )}

      {!blessed ? (
        <>
          <p className="text-stone-500 text-sm max-w-sm">
            Shall we share more of your reflections, open another bottle, or
            seal this one with a final blessing?
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <button
              onClick={onRestart}
              className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-600 text-sm tracking-wider hover:bg-stone-100 transition-colors"
            >
              Press This Verse Again
            </button>
            <button
              onClick={onOpenAnotherBottle}
              className="px-6 py-2.5 rounded-full border border-purple-300 text-purple-800 text-sm tracking-wider hover:bg-purple-50 transition-colors"
            >
              🍇 Open Another Bottle
            </button>
            <button
              onClick={() => setBlessed(true)}
              className="px-6 py-2.5 rounded-full bg-purple-900 text-purple-50 text-sm tracking-wider hover:bg-purple-950 transition-colors"
            >
              🙏 Receive a Final Blessing
            </button>
          </div>
        </>
      ) : (
        <div className="bg-gradient-to-b from-purple-50 to-white border border-purple-100 rounded-2xl px-6 py-6 max-w-md">
          <p className="text-stone-700 text-sm leading-relaxed italic">
            May the Lord of the Vineyard bless you and keep you, dear soul.
            May He tend the vine of your heart and make it fruitful in every
            season. Go in peace, carrying this cup with you until we meet
            again in the vineyard. 🍇🍷
          </p>
          <p className="text-stone-400 text-xs mt-4 tracking-wide">
            In the name of the Father, and of the Son, and of the Holy
            Spirit. Amen.
          </p>
        </div>
      )}

      <p className="text-stone-300 text-xs tracking-widest uppercase">
        Ora et Labora
      </p>
    </div>
  );
}
