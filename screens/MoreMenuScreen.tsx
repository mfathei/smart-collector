import React, { useState } from 'react';
// FIX: The 'Screen' enum is used as a value, so it should not be a type-only import.
import { Screen } from '../types';
import { UserCircleIcon, ReportsIcon, PrintIcon, SettingsIcon, LogoutIcon, ArrowLeftIcon } from '../components/icons';

interface MoreMenuScreenProps {
  navigateTo: (screen: Screen) => void;
}

const MenuHeader = ({ onBack }: { onBack: () => void }) => (
    <header className="bg-orange-500 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold mx-auto">لوحة التحكم</h1>
      <button onClick={onBack}><ArrowLeftIcon /></button>
    </header>
);

const MenuItem = ({ icon, label, onClick }: { icon: JSX.Element; label: string; onClick?: () => void }) => (
  <button onClick={onClick} className="w-full flex items-center p-4 border-b text-right space-x-4 space-x-reverse hover:bg-gray-50">
    {icon}
    <span className="text-lg text-gray-700">{label}</span>
  </button>
);

export default function MoreMenuScreen({ navigateTo }: MoreMenuScreenProps) {
  const [subScreen, setSubScreen] = useState<'main' | 'reports' | 'user' | 'reprint'>('main');

  const renderSubScreen = () => {
    switch (subScreen) {
      case 'user':
        return (
          <div className="p-4 text-gray-700">
            <h2 className="text-xl font-bold text-center mb-4 text-orange-600">بيانات المستخدم</h2>
            <div className="space-y-3 bg-white p-4 rounded-lg shadow">
              <p><strong>اسم المستخدم:</strong> 1385</p>
              <p><strong>اسم المندوب:</strong> عمر الناصر</p>
              <p><strong>حالة المستخدم:</strong> نشط</p>
              <p><strong>تاريخ البدأ:</strong> 01-01-2024</p>
              <p><strong>تاريخ النهاية:</strong> 31-12-2025</p>
            </div>
            <button onClick={() => setSubScreen('main')} className="mt-6 w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500">رجوع</button>
          </div>
        );
      case 'reports':
        return (
            <div className="p-4">
              <h2 className="text-xl font-bold text-center mb-4 text-orange-600">عرض التقارير في التاريخ</h2>
              <div className="space-y-4 bg-white p-6 rounded-lg shadow">
                <div className="text-right">
                  <label className="block text-gray-700 mb-1">من</label>
                  <input type="date" defaultValue="2025-08-05" className="w-full p-2 border rounded-md"/>
                </div>
                <div className="text-right">
                  <label className="block text-gray-700 mb-1">إلى</label>
                  <input type="date" defaultValue="2025-09-04" className="w-full p-2 border rounded-md"/>
                </div>
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 mt-4">عرض التقارير</button>
              </div>
              <button onClick={() => setSubScreen('main')} className="mt-6 w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500">رجوع</button>
            </div>
        );
      case 'reprint':
        return (
            <div className="p-4">
              <h2 className="text-xl font-bold text-center mb-4 text-orange-600">إعادة طباعة الإيصال</h2>
              <div className="space-y-4 bg-white p-6 rounded-lg shadow">
                <input type="text" placeholder="رقم الإيصال" className="w-full p-3 border rounded-md text-center"/>
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600">بحث</button>
                <button className="w-full bg-gray-500 text-white py-3 rounded-lg font-bold hover:bg-gray-600">طباعة آخر إيصال</button>
              </div>
              <button onClick={() => setSubScreen('main')} className="mt-6 w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500">رجوع</button>
            </div>
        );
      default:
        return (
          <div>
            <div className="flex flex-col items-center py-6 bg-gray-50">
              <UserCircleIcon className="h-24 w-24 text-gray-400" />
              <p className="mt-2 text-xl font-bold text-gray-800">الرصيد: 0</p>
            </div>
            <nav className="flex-grow">
              <MenuItem icon={<UserCircleIcon className="h-8 w-8 text-orange-500" />} label="بيانات المستخدم" onClick={() => setSubScreen('user')} />
              <MenuItem icon={<ReportsIcon className="h-8 w-8 text-orange-500"/>} label="التقارير" onClick={() => setSubScreen('reports')} />
              <MenuItem icon={<PrintIcon className="h-8 w-8 text-orange-500" />} label="إعادة الطباعة" onClick={() => setSubScreen('reprint')} />
              <MenuItem icon={<SettingsIcon className="h-8 w-8 text-orange-500" />} label="الإعدادات" onClick={() => alert('Settings clicked')} />
              <MenuItem icon={<LogoutIcon className="h-8 w-8 text-orange-500" />} label="تسجيل الخروج" onClick={() => navigateTo(Screen.DASHBOARD)} />
            </nav>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <MenuHeader onBack={() => subScreen === 'main' ? navigateTo(Screen.DASHBOARD) : setSubScreen('main')} />
      <div className="flex-grow overflow-y-auto">
        {renderSubScreen()}
      </div>
    </div>
  );
}