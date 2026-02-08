
import React, { useState, useEffect } from 'react';
import { MainTabType, ReimbursementRecord } from './types';
import HomeView from './components/HomeView';
import LinesView from './components/LinesView';
import ProfileView from './components/ProfileView';
import { Home, Map, User, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MainTabType>(MainTabType.HOME);
  const [records, setRecords] = useState<ReimbursementRecord[]>(() => {
    const saved = localStorage.getItem('sz_metro_records');
    return saved ? JSON.parse(saved) : [
      { id: '1', date: '2025-05-20', origin: '车公庙', destination: '深圳北站', amount: 5 },
      { id: '2', date: '2025-05-21', origin: '后海', destination: '福田', amount: 7 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('sz_metro_records', JSON.stringify(records));
  }, [records]);

  const addRecord = (record: ReimbursementRecord) => {
    setRecords([record, ...records]);
  };

  const deleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case MainTabType.HOME:
        return <HomeView onAddRecord={addRecord} records={records} onDeleteRecord={deleteRecord} />;
      case MainTabType.LINES:
        return <LinesView />;
      case MainTabType.PROFILE:
        return <ProfileView records={records} onDeleteRecord={deleteRecord} />;
      default:
        return <HomeView onAddRecord={addRecord} records={records} onDeleteRecord={deleteRecord} />;
    }
  };

  const tabTitle = {
    [MainTabType.HOME]: '智慧地铁',
    [MainTabType.LINES]: '地铁图',
    [MainTabType.PROFILE]: '我的报销'
  }[activeTab];

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-[#f7f7f7] shadow-2xl flex flex-col font-sans overflow-hidden">
      {/* Header - Fixed to prevent layout shift */}
      <header className={`sticky top-0 z-50 px-5 pt-8 pb-4 flex items-center justify-between transition-colors duration-500 ${
        activeTab === MainTabType.PROFILE ? 'bg-[#009174] text-white shadow-md' : 'bg-[#f7f7f7] text-gray-900'
      }`}>
        <div>
          <h1 className="text-xl font-black tracking-tighter uppercase">{tabTitle}</h1>
          <div className={`w-6 h-1 mt-1 rounded-full ${activeTab === MainTabType.PROFILE ? 'bg-white' : 'bg-[#009174]'}`}></div>
        </div>
        <div className="flex gap-4">
          <button className={`p-2 rounded-full transition-colors ${
            activeTab === MainTabType.PROFILE ? 'bg-white/10 hover:bg-white/20' : 'bg-white hover:bg-gray-100 shadow-sm border border-gray-100'
          }`}>
            <Bell size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 px-5 pt-4 pb-32 overflow-y-auto scroll-smooth">
        {renderContent()}
      </main>

      {/* Footer Navigation - Fixed Bottom Tab Bar */}
      <nav className="fixed bottom-0 max-w-md w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 flex py-3 px-8 justify-between items-center safe-bottom shadow-[0_-10px_40px_rgba(0,0,0,0.06)] z-[60]">
         <button 
           onClick={() => setActiveTab(MainTabType.HOME)}
           className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === MainTabType.HOME ? 'text-[#009174] scale-105 font-bold' : 'text-gray-300'}`}
         >
           <Home size={22} strokeWidth={activeTab === MainTabType.HOME ? 2.5 : 2} />
           <span className="text-[10px] uppercase tracking-widest">首页</span>
         </button>

         <button 
           onClick={() => setActiveTab(MainTabType.LINES)}
           className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === MainTabType.LINES ? 'text-[#009174] scale-105 font-bold' : 'text-gray-300'}`}
         >
           <Map size={22} strokeWidth={activeTab === MainTabType.LINES ? 2.5 : 2} />
           <span className="text-[10px] uppercase tracking-widest">线路图</span>
         </button>

         <button 
           onClick={() => setActiveTab(MainTabType.PROFILE)}
           className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === MainTabType.PROFILE ? 'text-[#009174] scale-105 font-bold' : 'text-gray-300'}`}
         >
           <User size={22} strokeWidth={activeTab === MainTabType.PROFILE ? 2.5 : 2} />
           <span className="text-[10px] uppercase tracking-widest">我的</span>
         </button>
      </nav>

      {/* Safe Area Notch Mockup */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-2xl z-[100] opacity-5 pointer-events-none"></div>
    </div>
  );
};

export default App;
