const CATEGORY_COLORS = {
  classic: 'bg-amber-100 text-amber-700',
  premium: 'bg-purple-100 text-purple-700',
  seasonal: 'bg-green-100 text-green-700',
  vegan: 'bg-teal-100 text-teal-700',
};

function Star({ filled, onClick }) {
  return (
    <button onClick={onClick} className="focus:outline-none p-0.5">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill={filled ? '#f59e0b' : 'none'}
        stroke={filled ? '#f59e0b' : '#d1d5db'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    </button>
  );
}

export default function FlavorCard({ flavor, triedEntry, isFavorite, onRate, onToggleFavorite }) {
  const { id, name, category, description, emoji, popular } = flavor;
  const rating = triedEntry?.rating ?? 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center text-3xl flex-shrink-0">
        {emoji}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">{name}</h3>
              {popular && (
                <span className="text-[9px] font-bold bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded-full uppercase tracking-wide">
                  Popular
                </span>
              )}
            </div>
            <span className={`inline-block mt-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide ${CATEGORY_COLORS[category]}`}>
              {category}
            </span>
          </div>

          <button
            onClick={() => onToggleFavorite(id)}
            className="flex-shrink-0 mt-0.5 p-0.5"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isFavorite ? '#f43f5e' : 'none'}
              stroke={isFavorite ? '#f43f5e' : '#d1d5db'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-1 leading-snug">{description}</p>

        <div className="flex items-center gap-0.5 mt-2">
          {[1, 2, 3, 4, 5].map(star => (
            <Star key={star} filled={star <= rating} onClick={() => onRate(id, star)} />
          ))}
          {rating > 0 && (
            <span className="text-[10px] text-gray-300 ml-1">Rated</span>
          )}
        </div>
      </div>
    </div>
  );
}
