export default function PassageCard({ passage, highlightWord }) {
  if (!passage) return null;

  const renderText = () => {
    if (!highlightWord) return passage.text;
    const parts = passage.text.split(new RegExp(`(${highlightWord})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === highlightWord.toLowerCase() ? (
        <mark key={i} className="bg-amber-200 text-amber-900 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
      <p className="text-xs uppercase tracking-widest text-stone-400 mb-4">
        Today's Scripture
      </p>
      <blockquote className="text-stone-800 text-lg md:text-xl leading-relaxed font-light italic mb-4">
        "{renderText()}"
      </blockquote>
      <cite className="text-sm text-stone-500 not-italic tracking-wide">
        — {passage.reference}
      </cite>
      {passage.theme && (
        <span className="ml-4 inline-block text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
          {passage.theme}
        </span>
      )}
    </div>
  );
}
