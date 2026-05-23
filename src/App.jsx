import { useState } from 'react';
import { useRewards } from './hooks/useRewards';
import Nav from './components/Nav';
import Dashboard from './components/Dashboard';
import FlavorCatalog from './components/FlavorCatalog';
import RewardsPage from './components/RewardsPage';
import ProfilePage from './components/ProfilePage';

export default function App() {
  const [tab, setTab] = useState('home');
  const rewards = useRewards();

  const renderPage = () => {
    switch (tab) {
      case 'home':
        return (
          <Dashboard
            customerName={rewards.customerName}
            currentStamps={rewards.currentStamps}
            totalPoints={rewards.totalPoints}
            availableRewards={rewards.availableRewards}
            STAMPS_PER_REWARD={rewards.STAMPS_PER_REWARD}
            addVisit={rewards.addVisit}
          />
        );
      case 'flavors':
        return (
          <FlavorCatalog
            triedFlavors={rewards.triedFlavors}
            favoriteFlavors={rewards.favoriteFlavors}
            rateFlavor={rewards.rateFlavor}
            toggleFavorite={rewards.toggleFavorite}
          />
        );
      case 'rewards':
        return (
          <RewardsPage
            availableRewards={rewards.availableRewards}
            totalPoints={rewards.totalPoints}
            redeemReward={rewards.redeemReward}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            customerName={rewards.customerName}
            setName={rewards.setName}
            totalVisits={rewards.totalVisits}
            totalPoints={rewards.totalPoints}
            triedFlavors={rewards.triedFlavors}
            favoriteFlavors={rewards.favoriteFlavors}
            joinDate={rewards.joinDate}
            availableRewards={rewards.availableRewards}
            rewardsEarned={rewards.rewardsEarned}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-lg mx-auto relative min-h-screen">
        <main>{renderPage()}</main>
        <Nav activeTab={tab} onChange={setTab} availableRewards={rewards.availableRewards} />
      </div>
    </div>
  );
}
