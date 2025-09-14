
import React, { useState, useCallback } from 'react';
import type { BasketItem } from './types';
import { Screen } from './types';
import DashboardScreen from './screens/DashboardScreen';
import MoreMenuScreen from './screens/MoreMenuScreen';
import ProjectsFlow from './screens/ProjectsFlow';
import SponsorshipsFlow from './screens/SponsorshipsFlow';
import BasketScreen from './screens/BasketScreen';

export default function App(): JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.DASHBOARD);
  const [basket, setBasket] = useState<BasketItem[]>([]);

  const navigateTo = useCallback((screen: Screen) => {
    setCurrentScreen(screen);
  }, []);

  const addToBasket = useCallback((item: Omit<BasketItem, 'id'>) => {
    setBasket(prev => [...prev, { ...item, id: Date.now().toString() }]);
    navigateTo(Screen.DASHBOARD);
  }, [navigateTo]);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.DASHBOARD:
        return <DashboardScreen navigateTo={navigateTo} basketCount={basket.length} />;
      case Screen.MORE_MENU:
        return <MoreMenuScreen navigateTo={navigateTo} />;
      case Screen.PROJECTS_FLOW:
        return <ProjectsFlow navigateTo={navigateTo} addToBasket={addToBasket} />;
      case Screen.SPONSORSHIPS_FLOW:
        return <SponsorshipsFlow navigateTo={navigateTo} addToBasket={addToBasket} />;
      case Screen.BASKET:
        return <BasketScreen navigateTo={navigateTo} basket={basket} setBasket={setBasket} />;
      default:
        return <DashboardScreen navigateTo={navigateTo} basketCount={basket.length} />;
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen font-sans">
      <div className="max-w-sm mx-auto bg-white shadow-lg h-screen overflow-y-auto">
        {renderScreen()}
      </div>
    </div>
  );
}
