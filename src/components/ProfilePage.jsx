import { useState } from 'react';
import { FLAVORS } from '../data/flavors';

export default function ProfilePage({
  customerName,
  setName,
  totalVisits,
  totalPoints,
  triedFlavors,
  favoriteFlavors,
  joinDate,
  rewardsEarned,
}) {
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(customerName);

  const handleSaveName = () => {
    setName(nameInput.trim());
    setEditing(false);
  };

  const initial = customerName ? customerName[0].toUpperCase() : '?';
  const memberSince = joinDate
    ? new Date(joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Today';

  const favoriteFlavorData = FLAVORS.filter(f => favoriteFlavors.includes(f.id));

  return (
    <div>
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 px-4 pt-10 pb-10">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-3xl font-bold text-white mb-3 select-none">
            {initial}
          </div>

          {editing ? (
            <div className="flex items-center gap-2 mt-1">
              <input
                autoFocus
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSaveName()}
                placeholder="Your name"
                className="bg-white/20 text-white placeholder-white/50 border border-white/40 rounded-xl px-3 py-2 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-white/50 w-40"
              />
              <button
                onClick={handleSaveName}
                className="bg-white text-pink-600 font-bold px-3 py-2 rounded-xl text-sm"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 mt-1">
              <h1 className="text-white font-bold text-xl">
                {customerName || 'Add Your Name'}
              </h1>
              <button
                onClick={() => { setNameInput(customerName); setEditing(true); }}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Edit name"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            </div>
          )}

          <p className="text-pink-200 text-xs mt-1.5">Member since {memberSince}</p>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Total Visits', value: totalVisits, emoji: '🛍️' },
            { label: 'Points Earned', value: totalPoints, emoji: '⭐' },
            { label: 'Flavors Rated', value: triedFlavors.length, emoji: '🍦' },
            { label: 'Rewards Earned', value: rewardsEarned, emoji: '🎁' },
          ].map(({ label, value, emoji }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="text-2xl mb-1">{emoji}</div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-xs text-gray-400 font-medium">{label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span>❤️</span> Favorite Flavors
          </h2>
          {favoriteFlavorData.length === 0 ? (
            <p className="text-sm text-gray-400">
              Tap the heart on any flavor to save your favorites.
            </p>
          ) : (
            <div className="space-y-2.5">
              {favoriteFlavorData.map(f => (
                <div key={f.id} className="flex items-center gap-3">
                  <span className="text-xl">{f.emoji}</span>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">{f.name}</div>
                    <div className="text-xs text-gray-400 capitalize">{f.category}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {triedFlavors.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <h2 className="font-bold text-gray-900 mb-3">Flavors You've Rated</h2>
            <div className="space-y-2.5">
              {triedFlavors.map(tried => {
                const flavor = FLAVORS.find(f => f.id === tried.id);
                if (!flavor) return null;
                return (
                  <div key={tried.id} className="flex items-center gap-3">
                    <span className="text-xl">{flavor.emoji}</span>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-800">{flavor.name}</div>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => (
                        <svg
                          key={s}
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill={s <= tried.rating ? '#f59e0b' : 'none'}
                          stroke={s <= tried.rating ? '#f59e0b' : '#d1d5db'}
                          strokeWidth="2"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="h-24" />
    </div>
  );
}
