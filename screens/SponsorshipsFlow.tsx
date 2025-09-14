import React, { useState } from 'react';
// FIX: 'Screen' is used as a value, so it needs a value import. Other imports are types.
import { Screen } from '../types';
import type { BasketItem, SponsorshipCase } from '../types';
import { SPONSORSHIP_TYPES, SPONSORSHIP_CASES } from '../constants';
import { ArrowLeftIcon, PlusIcon, SearchIcon } from '../components/icons';

interface SponsorshipsFlowProps {
  navigateTo: (screen: Screen) => void;
  addToBasket: (item: Omit<BasketItem, 'id'>) => void;
}

type Step = 'START' | 'TYPE' | 'CASES' | 'DONOR';

const FlowHeader = ({ title, onBack }: { title: string, onBack: () => void }) => (
    <header className="bg-orange-500 text-white p-4 flex justify-between items-center sticky top-0">
        <h1 className="text-xl font-bold mx-auto">{title}</h1>
        <button onClick={onBack}><ArrowLeftIcon /></button>
    </header>
);

const StepButton = ({ label, onClick }: { label: string, onClick: () => void }) => (
    <button onClick={onClick} className="bg-white rounded-lg shadow-lg flex flex-col items-center justify-center p-8 space-y-4 hover:bg-orange-50 transition-colors">
        <div className="bg-gray-200 rounded-full p-4 text-gray-600"><PlusIcon className="h-12 w-12" /></div>
        <span className="text-xl font-bold text-gray-800">{label}</span>
    </button>
);

const CaseCard = ({ caseData, onSelect }: {caseData: SponsorshipCase, onSelect: (c: SponsorshipCase) => void}) => (
    <div className="bg-white rounded-lg shadow p-4 space-y-2 text-right">
        <div className="flex justify-between items-center">
            <span className={`px-2 py-1 text-sm rounded ${caseData.gender === 'female' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'}`}>{caseData.gender === 'female' ? 'أنثى' : 'ذكر'}</span>
            <h3 className="font-bold text-gray-800">{caseData.name}</h3>
        </div>
        <p className="text-sm text-gray-600"><strong>الميلاد:</strong> {caseData.dob}</p>
        <p className="text-sm text-gray-600"><strong>رقم الحالة:</strong> {caseData.caseNumber}</p>
        <p className="text-sm text-gray-600"><strong>الجنسية:</strong> {caseData.nationality}</p>
        <button onClick={() => onSelect(caseData)} className="mt-2 w-full bg-green-500 text-white py-1 rounded hover:bg-green-600">اختيار</button>
    </div>
);

export default function SponsorshipsFlow({ navigateTo, addToBasket }: SponsorshipsFlowProps) {
  const [step, setStep] = useState<Step>('START');
  const [sponsorshipData, setSponsorshipData] = useState<SponsorshipCase | null>(null);

  const handleAddToBasket = () => {
      if(sponsorshipData) {
        addToBasket({ name: `كفالة ${sponsorshipData.name}`, type: 'sponsorship', amount: 150 }); // Mock amount
      } else {
        alert("يرجى اختيار حالة");
      }
  };

  const renderStep = () => {
    switch(step) {
      case 'START':
        return (
            <div className="p-8 grid grid-cols-2 gap-8 flex-grow content-center">
               <StepButton label="كفالة جديدة" onClick={() => setStep('TYPE')} />
               <StepButton label="كفالة قديمة" onClick={() => alert("Not implemented")} />
            </div>
        );
      case 'TYPE':
        return (
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4">
              {SPONSORSHIP_TYPES.map(st => (
                <button key={st.id} onClick={() => setStep('CASES')} className="bg-white p-3 rounded-lg shadow flex flex-col items-center space-y-2 text-center hover:bg-orange-50">
                  <div className="text-4xl">{st.icon}</div>
                  <span className="text-xs font-semibold">{st.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 'CASES':
        return (
            <div className="p-4 space-y-4">
                 <div className="relative">
                    <input type="text" placeholder="بحث..." className="w-full bg-white border-2 border-gray-300 rounded-lg p-2 pr-10 focus:outline-none focus:border-orange-400"/>
                    <div className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400"><SearchIcon /></div>
                </div>
                {SPONSORSHIP_CASES.map(c => <CaseCard key={c.id} caseData={c} onSelect={(selectedCase) => {
                    setSponsorshipData(selectedCase);
                    setStep('DONOR');
                }} />)}
            </div>
        );
        case 'DONOR':
        return (
            <div className="p-4 space-y-4">
                <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">اسم المتبرع *</label>
                    <div className="relative">
                        <input type="text" placeholder="بحث عن اسم المتبرع" className="w-full mt-1 p-2 border rounded-md pr-10"/>
                        <SearchIcon className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 h-5 w-5"/>
                    </div>
                </div>
                 <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">رقم الجوال *</label>
                    <input type="tel" className="w-full mt-1 p-2 border rounded-md"/>
                </div>
            </div>
        );
    }
  }

  const getTitle = () => {
    const titles: Record<Step, string> = {
        START: 'باب الكفالات',
        TYPE: 'نوع الكفالة',
        CASES: 'اختر الحالات',
        DONOR: 'بيانات المتبرع للكفالات',
    };
    return titles[step];
  };
  
  const handleBack = () => {
    const order: Step[] = ['START', 'TYPE', 'CASES', 'DONOR'];
    const currentIndex = order.indexOf(step);
    if (currentIndex > 0) {
        setStep(order[currentIndex - 1]);
    } else {
        navigateTo(Screen.DASHBOARD);
    }
  };

  const handleNext = () => {
    const order: Step[] = ['START', 'TYPE', 'CASES', 'DONOR'];
    const currentIndex = order.indexOf(step);
    if (currentIndex < order.length - 1) {
        setStep(order[currentIndex + 1]);
    } else {
        handleAddToBasket();
    }
  };


  return (
    <div className="flex flex-col h-full bg-gray-100">
      <FlowHeader title={getTitle()} onBack={handleBack}/>
      <main className="flex-grow overflow-y-auto">
        {renderStep()}
      </main>
      {step !== 'START' && (
        <div className="p-4 bg-white border-t grid grid-cols-2 gap-4">
            <button onClick={handleBack} className="bg-gray-300 text-gray-800 py-3 rounded-lg font-bold">رجوع</button>
            <button onClick={handleNext} className="bg-orange-500 text-white py-3 rounded-lg font-bold">{step === 'DONOR' ? 'إضافة للسلة' : 'التالي'}</button>
        </div>
      )}
    </div>
  );
}