export default function Vineyard({ passages, currentId, onChoose, onCancel }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <span className="text-3xl" aria-hidden="true">
          🍇
        </span>
        <h2 className="mt-2 text-xl md:text-2xl font-light tracking-wide text-stone-800">
          Walk the Rows of the Vineyard
        </h2>
        <p className="mt-2 text-sm text-stone-500 max-w-md mx-auto">
          Choose another cluster of Scripture to press into wine, dear soul.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {passages.map((p) => (
          <button
            key={p.id}
            onClick={() => onChoose(p)}
            className={`text-left rounded-2xl border p-4 transition-colors ${
              p.id === currentId
                ? "border-purple-300 bg-purple-50"
                : "border-stone-200 bg-white hover:border-purple-200 hover:bg-purple-50/50"
            }`}
          >
            <p className="text-sm font-medium text-stone-700">{p.reference}</p>
            <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest">
              {p.theme}
            </p>
            <p className="text-xs text-stone-500 mt-2 line-clamp-2 italic">
              &ldquo;{p.text}&rdquo;
            </p>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onCancel}
          className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-600 text-sm tracking-wider hover:bg-stone-100 transition-colors"
        >
          ← Return to the Cellar
        </button>
      </div>
    </div>
  );
}
