import React from 'react';
// FIX: The 'Screen' enum is used as a value, so it should not be a type-only import.
import { Screen } from '../types';
import { MenuIcon, BasketIcon, SearchIcon } from '../components/icons';

interface DashboardScreenProps {
  navigateTo: (screen: Screen) => void;
  basketCount: number;
}

const Header = ({ navigateTo, basketCount }: DashboardScreenProps) => (
  <header className="bg-orange-500 text-white p-4 flex justify-between items-center">
    <button onClick={() => navigateTo(Screen.MORE_MENU)}><MenuIcon /></button>
    <h1 className="text-xl font-bold">المحصل الذكي</h1>
    <button onClick={() => navigateTo(Screen.BASKET)}><BasketIcon count={basketCount} /></button>
  </header>
);

const BottomNav = ({ navigateTo }: Pick<DashboardScreenProps, 'navigateTo'>) => (
  <nav className="bg-white border-t-2 border-orange-500 p-2 flex justify-around fixed bottom-0 w-full max-w-sm mx-auto">
    <button onClick={() => alert("Coupons not implemented")} className="flex flex-col items-center text-gray-600 hover:text-orange-500">
      <span className="text-3xl">🎟️</span>
      <span className="text-xs">الكوبونات</span>
    </button>
    <button onClick={() => navigateTo(Screen.PROJECTS_FLOW)} className="flex flex-col items-center text-gray-600 hover:text-orange-500">
      <span className="text-3xl">🏗️</span>
      <span className="text-xs">المشروعات</span>
    </button>
    <button onClick={() => navigateTo(Screen.SPONSORSHIPS_FLOW)} className="flex flex-col items-center text-gray-600 hover:text-orange-500">
      <span className="text-3xl">🤝</span>
      <span className="text-xs">الكفالات</span>
    </button>
  </nav>
);

export default function DashboardScreen({ navigateTo, basketCount }: DashboardScreenProps) {
  return (
    <div className="flex flex-col h-full">
      <Header navigateTo={navigateTo} basketCount={basketCount} />
      <main className="flex-grow p-4 space-y-4 overflow-y-auto pb-20">
        <div className="relative">
          <input
            type="text"
            placeholder="بحث..."
            className="w-full bg-gray-100 border-2 border-gray-300 rounded-lg p-2 pr-10 focus:outline-none focus:border-orange-400"
          />
          <div className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="https://picsum.photos/400/200?random=1" alt="Palestine Aid" className="w-full h-40 object-cover" />
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-800">أغيثوا أهلنا في فلسطين</h2>
            <p className="text-gray-600 text-sm">ساهم في دعم إخواننا في فلسطين</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="https://picsum.photos/400/200?random=2" alt="Waqf" className="w-full h-40 object-cover" />
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-800">وقفنا العطاء</h2>
            <p className="text-gray-600 text-sm">أجر مستمر وثواب لا ينقطع</p>
          </div>
        </div>

      </main>
      <BottomNav navigateTo={navigateTo} />
    </div>
  );
}