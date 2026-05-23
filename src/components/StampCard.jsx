export default function StampCard({ currentStamps, STAMPS_PER_REWARD }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-pink-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900">Stamp Card</h3>
          <p className="text-sm text-gray-400">
            {currentStamps === 0
              ? `Collect ${STAMPS_PER_REWARD} stamps for a free scoop`
              : `${STAMPS_PER_REWARD - currentStamps} more to your next reward`}
          </p>
        </div>
        <div className="text-2xl font-bold text-pink-500">
          {currentStamps}/{STAMPS_PER_REWARD}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: STAMPS_PER_REWARD }).map((_, i) => (
          <div
            key={i}
            className={`aspect-square rounded-xl flex items-center justify-center text-xl transition-all ${
              i < currentStamps ? 'bg-pink-100 shadow-inner' : 'bg-gray-100'
            }`}
          >
            {i < currentStamps ? (
              '🍦'
            ) : (
              <span className="w-3 h-3 rounded-full border-2 border-gray-300 block" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full transition-all duration-500"
          style={{ width: `${(currentStamps / STAMPS_PER_REWARD) * 100}%` }}
        />
      </div>
    </div>
  );
}
