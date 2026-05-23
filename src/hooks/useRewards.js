import { useState, useEffect } from 'react';

const STORAGE_KEY = 'flavor-rewards-v1';
const STAMPS_PER_REWARD = 10;
const POINTS_PER_VISIT = 50;

const DEFAULT_STATE = {
  customerName: '',
  totalVisits: 0,
  totalPoints: 0,
  currentStamps: 0,
  rewardsEarned: 0,
  rewardsRedeemed: 0,
  triedFlavors: [],
  favoriteFlavors: [],
  joinDate: null,
};

export function useRewards() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_STATE, ...JSON.parse(saved) };
    } catch {
      // ignore parse errors
    }
    return { ...DEFAULT_STATE, joinDate: new Date().toISOString() };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addVisit = () => {
    setState(s => {
      const newStamps = s.currentStamps + 1;
      const rewardEarned = newStamps >= STAMPS_PER_REWARD;
      return {
        ...s,
        totalVisits: s.totalVisits + 1,
        totalPoints: s.totalPoints + POINTS_PER_VISIT,
        currentStamps: rewardEarned ? 0 : newStamps,
        rewardsEarned: rewardEarned ? s.rewardsEarned + 1 : s.rewardsEarned,
      };
    });
  };

  const redeemReward = () => {
    setState(s => {
      if (s.rewardsEarned - s.rewardsRedeemed <= 0) return s;
      return { ...s, rewardsRedeemed: s.rewardsRedeemed + 1 };
    });
  };

  const rateFlavor = (flavorId, rating) => {
    setState(s => {
      const exists = s.triedFlavors.find(f => f.id === flavorId);
      return {
        ...s,
        triedFlavors: exists
          ? s.triedFlavors.map(f => f.id === flavorId ? { ...f, rating } : f)
          : [...s.triedFlavors, { id: flavorId, rating, date: new Date().toISOString() }],
      };
    });
  };

  const toggleFavorite = (flavorId) => {
    setState(s => ({
      ...s,
      favoriteFlavors: s.favoriteFlavors.includes(flavorId)
        ? s.favoriteFlavors.filter(id => id !== flavorId)
        : [...s.favoriteFlavors, flavorId],
    }));
  };

  const setName = (name) => setState(s => ({ ...s, customerName: name }));

  return {
    ...state,
    availableRewards: state.rewardsEarned - state.rewardsRedeemed,
    stampsNeeded: STAMPS_PER_REWARD - state.currentStamps,
    STAMPS_PER_REWARD,
    POINTS_PER_VISIT,
    addVisit,
    redeemReward,
    rateFlavor,
    toggleFavorite,
    setName,
  };
}
