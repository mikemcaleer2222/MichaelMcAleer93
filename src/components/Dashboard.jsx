import { useState } from 'react';
import StampCard from './StampCard';
import { FLAVOR_OF_WEEK, FEATURED_FLAVOR } from '../data/flavors';

export default function Dashboard({
  customerName,
  currentStamps,
  totalPoints,
  availableRewards,
  STAMPS_PER_REWARD,
  addVisit,
}) {
  const [checkedIn, setCheckedIn] = useState(false);
  const [earnedReward, setEarnedReward] = useState(false);

  const handleCheckIn = () => {
    const willEarnReward = currentStamps + 1 >= STAMPS_PER_REWARD;
    addVisit();
    setCheckedIn(true);
    setEarnedReward(willEarnReward);
    setTimeout(() => {
      setCheckedIn(false);
      setEarnedReward(false);
    }, 3500);
  };

  const firstName = customerName ? customerName.split(' ')[0] : null;
  const greeting = firstName ? `Hey, ${firstName}!` : 'Welcome back!';

  return (
    <div>
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 px-4 pt-10 pb-8">
        <p className="text-pink-200 text-sm font-medium mb-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="text-white font-bold text-2xl">{greeting} 👋</h1>

        <div className="flex gap-3 mt-5">
          <div className="flex-1 bg-white/20 backdrop-blur rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-white">{totalPoints}</div>
            <div className="text-pink-100 text-xs font-medium mt-0.5">Points</div>
          </div>
          <div className="flex-1 bg-white/20 backdrop-blur rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-white">{currentStamps}/{STAMPS_PER_REWARD}</div>
            <div className="text-pink-100 text-xs font-medium mt-0.5">Stamps</div>
          </div>
          <div className="flex-1 bg-white/20 backdrop-blur rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-white">{availableRewards}</div>
            <div className="text-pink-100 text-xs font-medium mt-0.5">Rewards</div>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4">
        {checkedIn && (
          <div className={`rounded-2xl p-4 text-center font-semibold text-sm border ${
            earnedReward
              ? 'bg-amber-50 border-amber-200 text-amber-700'
              : 'bg-green-50 border-green-200 text-green-700'
          }`}>
            {earnedReward
              ? '🎉 You earned a free scoop! Check your Rewards tab.'
              : `✓ Stamp added! ${STAMPS_PER_REWARD - currentStamps} more to your next reward.`}
          </div>
        )}

        <StampCard currentStamps={currentStamps} STAMPS_PER_REWARD={STAMPS_PER_REWARD} />

        <button
          onClick={handleCheckIn}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 rounded-2xl shadow-md hover:shadow-lg active:scale-95 transition-all text-base"
        >
          🍦 Check In at Register
        </button>
        <p className="text-center text-xs text-gray-400 -mt-2">Ask your server to tap this when you purchase</p>

        {FLAVOR_OF_WEEK && (
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-amber-100 rounded-2xl p-4">
            <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Flavor of the Week</div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{FLAVOR_OF_WEEK.emoji}</span>
              <div>
                <div className="font-bold text-gray-900">{FLAVOR_OF_WEEK.name}</div>
                <div className="text-sm text-gray-500 leading-snug">{FLAVOR_OF_WEEK.description}</div>
              </div>
            </div>
          </div>
        )}

        {FEATURED_FLAVOR && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 rounded-2xl p-4">
            <div className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-2">Fan Favorite</div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{FEATURED_FLAVOR.emoji}</span>
              <div>
                <div className="font-bold text-gray-900">{FEATURED_FLAVOR.name}</div>
                <div className="text-sm text-gray-500 leading-snug">{FEATURED_FLAVOR.description}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="h-24" />
    </div>
  );
}
