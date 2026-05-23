import { useState } from 'react';
import FlavorCard from './FlavorCard';
import { FLAVORS, CATEGORIES } from '../data/flavors';

export default function FlavorCatalog({ triedFlavors, favoriteFlavors, rateFlavor, toggleFavorite }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = FLAVORS.filter(f => {
    const matchesCategory = activeCategory === 'all' || f.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch = f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 px-4 pt-10 pb-6">
        <h1 className="text-white font-bold text-2xl mb-4">Flavors</h1>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search flavors..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>
      </div>

      <div className="px-4 py-3 flex gap-2 overflow-x-auto border-b border-gray-100 bg-white sticky top-0 z-10">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              activeCategory === cat.id
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="px-4 py-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-2">🔍</div>
            <p className="font-medium">No flavors found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        ) : (
          filtered.map(flavor => (
            <FlavorCard
              key={flavor.id}
              flavor={flavor}
              triedEntry={triedFlavors.find(f => f.id === flavor.id)}
              isFavorite={favoriteFlavors.includes(flavor.id)}
              onRate={rateFlavor}
              onToggleFavorite={toggleFavorite}
            />
          ))
        )}
      </div>

      <div className="h-24" />
    </div>
  );
}
