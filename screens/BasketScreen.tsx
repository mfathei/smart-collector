import React from 'react';
// FIX: 'Screen' is used as a value, so it needs a value import. 'BasketItem' is a type.
import { Screen } from '../types';
import type { BasketItem } from '../types';
import { ArrowLeftIcon, PrintIcon } from '../components/icons';

interface BasketScreenProps {
  navigateTo: (screen: Screen) => void;
  basket: BasketItem[];
  setBasket: React.Dispatch<React.SetStateAction<BasketItem[]>>;
}

const BasketHeader = ({ onBack }: { onBack: () => void }) => (
    <header className="bg-orange-500 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold mx-auto">السلة</h1>
        <button onClick={onBack}><ArrowLeftIcon /></button>
    </header>
);

export default function BasketScreen({ navigateTo, basket, setBasket }: BasketScreenProps) {
  const totalAmount = basket.reduce((sum, item) => sum + item.amount, 0);

  const removeItem = (id: string) => {
    setBasket(basket.filter(item => item.id !== id));
  };
  
  return (
    <div className="flex flex-col h-full bg-gray-100">
        <BasketHeader onBack={() => navigateTo(Screen.DASHBOARD)} />
        <main className="flex-grow p-4 overflow-y-auto">
            {basket.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">السلة فارغة.</p>
            ) : (
                <div className="space-y-3">
                    <div className="grid grid-cols-12 gap-2 font-bold text-gray-600 border-b pb-2">
                        <div className="col-span-6">الإسم</div>
                        <div className="col-span-4 text-center">المبلغ</div>
                        <div className="col-span-2"></div>
                    </div>
                    {basket.map(item => (
                        <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded-lg shadow-sm">
                            <div className="col-span-6 text-sm font-semibold text-gray-800">{item.name}</div>
                            <div className="col-span-4 text-center text-gray-700">{item.amount.toLocaleString()}</div>
                            <div className="col-span-2 flex justify-end">
                                <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
        {basket.length > 0 && (
            <footer className="p-4 bg-white border-t-2 border-orange-500">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold">المجموع:</span>
                    <span className="text-xl font-bold text-orange-600">{totalAmount.toLocaleString()} درهم</span>
                </div>
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 space-x-reverse hover:bg-orange-600">
                    <PrintIcon className="h-6 w-6"/>
                    <span>تأكيد وطباعة</span>
                </button>
            </footer>
        )}
    </div>
  );
}