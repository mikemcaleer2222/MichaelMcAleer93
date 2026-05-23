import { useState } from 'react';

export default function RewardsPage({ availableRewards, totalPoints, redeemReward }) {
  const [justRedeemed, setJustRedeemed] = useState(false);

  const handleRedeem = () => {
    redeemReward();
    setJustRedeemed(true);
    setTimeout(() => setJustRedeemed(false), 4000);
  };

  return (
    <div>
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 px-4 pt-10 pb-8">
        <h1 className="text-white font-bold text-2xl">Rewards</h1>
        <p className="text-pink-200 text-sm mt-1">Redeem your stamps and points</p>
      </div>

      <div className="px-4 py-5 space-y-4">
        {justRedeemed && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center text-green-700 font-semibold text-sm">
            🎉 Enjoy your free scoop! Show this screen to your server.
          </div>
        )}

        <div className={`rounded-2xl p-5 border ${
          availableRewards > 0
            ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'
            : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900 text-lg">Free Scoop</h2>
              <p className="text-sm text-gray-500 mt-0.5">One scoop of any flavor</p>
            </div>
            <div className="text-right">
              <div className={`text-4xl font-bold ${availableRewards > 0 ? 'text-amber-500' : 'text-gray-300'}`}>
                {availableRewards}
              </div>
              <div className="text-xs text-gray-400 font-medium">available</div>
            </div>
          </div>

          <button
            onClick={handleRedeem}
            disabled={availableRewards === 0}
            className={`mt-4 w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
              availableRewards > 0
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow hover:shadow-md active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {availableRewards > 0 ? '🍦 Redeem Free Scoop' : 'No rewards yet — keep collecting stamps!'}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-1">Points Balance</h2>
          <div className="flex items-end gap-1">
            <span className="text-4xl font-bold text-purple-600">{totalPoints}</span>
            <span className="text-gray-400 text-sm mb-1.5">pts</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">Earn 50 points per visit. Points store coming soon!</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4">How It Works</h2>
          <div className="space-y-3">
            {[
              { emoji: '🛍️', text: 'Purchase any scoop at the register' },
              { emoji: '✓', text: 'Ask staff to check you in and earn a stamp' },
              { emoji: '🍦', text: 'Collect 10 stamps for a free scoop' },
              { emoji: '⭐', text: 'Earn 50 bonus points every visit' },
              { emoji: '❤️', text: 'Rate flavors and build your favorites list' },
            ].map(({ emoji, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="w-8 h-8 bg-pink-50 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                  {emoji}
                </span>
                <span className="text-sm text-gray-600">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-24" />
    </div>
  );
}
