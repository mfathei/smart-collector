import React, { useState } from 'react';
// FIX: 'Screen' is used as a value, so it needs a value import. 'BasketItem' is a type.
import { Screen } from '../types';
import type { BasketItem } from '../types';
import { PROJECT_TYPES, COUNTRIES } from '../constants';
import { ArrowLeftIcon, SearchIcon, PlusIcon } from '../components/icons';

interface ProjectsFlowProps {
  navigateTo: (screen: Screen) => void;
  addToBasket: (item: Omit<BasketItem, 'id'>) => void;
}

type Step = 'START' | 'TYPE' | 'COUNTRY' | 'DETAILS' | 'DONOR';

const FlowHeader = ({ title, onBack }: { title: string, onBack: () => void }) => (
    <header className="bg-orange-500 text-white p-4 flex justify-between items-center sticky top-0">
        <h1 className="text-xl font-bold mx-auto">{title}</h1>
        <button onClick={onBack}><ArrowLeftIcon /></button>
    </header>
);

const StepButton = ({ label, onClick }: { label: string, onClick: () => void }) => (
    <button onClick={onClick} className="bg-white rounded-lg shadow-lg flex flex-col items-center justify-center p-8 space-y-4 hover:bg-orange-50 transition-colors">
        <div className="bg-gray-200 rounded-full p-4 text-gray-600"><PlusIcon /></div>
        <span className="text-xl font-bold text-gray-800">{label}</span>
    </button>
);

export default function ProjectsFlow({ navigateTo, addToBasket }: ProjectsFlowProps) {
  const [step, setStep] = useState<Step>('START');
  const [projectData, setProjectData] = useState({ name: '', type: '', country: '', amount: 0 });

  const handleAddToBasket = () => {
      if(projectData.name && projectData.amount > 0) {
        addToBasket({ name: projectData.name, type: 'project', amount: projectData.amount });
      } else {
        alert("يرجى إكمال جميع الحقول");
      }
  };

  const renderStep = () => {
    switch(step) {
      case 'START':
        return (
            <div className="p-8 grid grid-cols-2 gap-8 flex-grow content-center">
               <StepButton label="جديد" onClick={() => setStep('TYPE')} />
               <StepButton label="قديم" onClick={() => alert("Not implemented")} />
            </div>
        );
      case 'TYPE':
        return (
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4">
              {PROJECT_TYPES.map(pt => (
                <button key={pt.id} onClick={() => { setProjectData(d => ({ ...d, type: pt.name })); setStep('COUNTRY'); }} className="bg-white p-3 rounded-lg shadow flex flex-col items-center space-y-2 text-center hover:bg-orange-50">
                  <div className="text-4xl">{pt.icon}</div>
                  <span className="text-xs font-semibold">{pt.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 'COUNTRY':
        return (
            <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                {COUNTRIES.map(c => (
                    <button key={c.id} onClick={() => { setProjectData(d => ({...d, country: c.name})); setStep('DETAILS'); }} className="bg-white p-3 rounded-lg shadow flex flex-col items-center space-y-2 text-center hover:bg-orange-50">
                        <img src={c.flag} alt={c.name} className="w-16 h-10 object-cover rounded"/>
                        <span className="text-xs font-semibold">{c.name}</span>
                    </button>
                ))}
                </div>
          </div>
        );
      case 'DETAILS':
        return (
            <div className="p-4 space-y-4">
                <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">دراسة المشروع *</label>
                    <select className="w-full mt-1 p-2 border rounded-md">
                        <option>بئر سطحي مزود ببكرة سحب</option>
                        <option>حفر بئر سطحي بعمق 100 متر</option>
                    </select>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">التكلفة</label>
                    <input type="number" value={projectData.amount || 2300} onChange={e => setProjectData(d => ({...d, amount: Number(e.target.value)}))} className="w-full mt-1 p-2 border rounded-md"/>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">اسم المشروع *</label>
                    <input type="text" onChange={e => setProjectData(d => ({...d, name: e.target.value}))} placeholder="ادخل اسم المشروع" className="w-full mt-1 p-2 border rounded-md"/>
                </div>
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
                <div className="bg-white p-4 rounded-lg shadow text-right">
                    <label className="font-bold">صندوق البريد</label>
                    <input type="text" className="w-full mt-1 p-2 border rounded-md"/>
                </div>
            </div>
        );
    }
  }

  const getTitle = () => {
    const titles: Record<Step, string> = {
        START: 'باب المشاريع',
        TYPE: 'نوع المشروع',
        COUNTRY: 'الدولة',
        DETAILS: 'دراسة المشروع',
        DONOR: 'بيانات المتبرع'
    };
    return titles[step];
  };
  
  const handleBack = () => {
    const order: Step[] = ['START', 'TYPE', 'COUNTRY', 'DETAILS', 'DONOR'];
    const currentIndex = order.indexOf(step);
    if (currentIndex > 0) {
        setStep(order[currentIndex - 1]);
    } else {
        navigateTo(Screen.DASHBOARD);
    }
  };

  const handleNext = () => {
    const order: Step[] = ['START', 'TYPE', 'COUNTRY', 'DETAILS', 'DONOR'];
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