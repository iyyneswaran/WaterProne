import React, { useState, useEffect, Suspense } from 'react';
import { useVillages, useSensorStream } from './hooks/useData';
import { TRANSLATIONS, API_BASE_URL } from './constants';
import { DashboardState, HealthReport, AlertRecord } from '../types';
import ThreeBackground from './components/ThreeBackground';
import { LayoutDashboard, Bell, Languages, PlayCircle, StopCircle, Moon, Sun, Menu } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Lazy load heavy components
const RiskMap = React.lazy(() => import('./components/RiskMap'));
const AnalyticsPanel = React.lazy(() => import('./components/AnalyticsPanel'));
const AlertsTable = React.lazy(() => import('./components/AlertsTable'));

function App() {
  // State
  const [state, setState] = useState<DashboardState>({
    selectedVillageId: null,
    dateRange: { start: new Date(), end: new Date() },
    isDemoMode: false,
    language: 'en'
  });
  
  const [darkMode, setDarkMode] = useState(false);
  const [alerts, setAlerts] = useState<AlertRecord[]>([]);
  const [healthData, setHealthData] = useState<HealthReport[]>([]);

  // Hooks
  const { villages, loading: villagesLoading } = useVillages();
  const sensorStream = useSensorStream(state.isDemoMode);
  
  // Handlers
  const toggleLang = () => setState(prev => ({ ...prev, language: prev.language === 'en' ? 'ta' : 'en' }));
  const toggleDemo = () => setState(prev => ({ ...prev, isDemoMode: !prev.isDemoMode }));
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Initial Data Fetch (Mock)
  useEffect(() => {
    fetch(`${API_BASE_URL}/alerts`).then(r => r.json()).then(setAlerts).catch(() => {});
    fetch(`${API_BASE_URL}/health-reports`).then(r => r.json()).then(setHealthData).catch(() => {});
  }, []);

  // GSAP Intro
  useGSAP(() => {
    gsap.from(".main-layout > div", {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  const t = TRANSLATIONS[state.language];
  const selectedVillageData = villages.find(v => v.id === state.selectedVillageId);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gray-50 dark:bg-brand-dark transition-colors duration-300">
      <ThreeBackground active={!villagesLoading} />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-brand-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold">J</div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-blue-600 dark:to-blue-400">
            {t.app_title}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={toggleDemo} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition ${state.isDemoMode ? 'bg-red-500/10 text-red-500 animate-pulse' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
             {state.isDemoMode ? <StopCircle size={14} /> : <PlayCircle size={14} />}
             {t.demo_mode}
          </button>

          <button onClick={toggleLang} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300">
            <Languages size={20} />
          </button>
          
          <button onClick={toggleTheme} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="bg-brand-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-500/30 transition">
            {t.send_alert}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-4 md:p-6 main-layout">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-100px)]">
            
            {/* Left Sidebar (Collapsible on mobile, static on desktop for this demo) */}
            <aside className="hidden lg:block lg:col-span-2 space-y-4">
                <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-xs uppercase font-bold text-gray-400 mb-4">Filters</h2>
                    <div className="space-y-3">
                        <div>
                            <label className="text-xs text-gray-500">{t.district}</label>
                            <select className="w-full mt-1 bg-gray-50 dark:bg-gray-800 border-none rounded text-sm p-2">
                                <option>Chengalpattu</option>
                                <option>Kancheepuram</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-gray-500">Risk Level</label>
                            <input type="range" className="w-full mt-2 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-xs uppercase font-bold text-gray-400 mb-2">Legend</h2>
                    <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-risk-high"></div> High Risk (>70)</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-risk-med"></div> Medium Risk</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-risk-low"></div> Low Risk</div>
                    </div>
                </div>
            </aside>

            {/* Center Map */}
            <section className="lg:col-span-6 flex flex-col h-full bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 relative">
                <Suspense fallback={<div className="flex items-center justify-center h-full">Loading Map...</div>}>
                    <RiskMap 
                        villages={villages} 
                        selectedId={state.selectedVillageId} 
                        onSelect={(id) => setState(prev => ({ ...prev, selectedVillageId: id }))}
                        lang={state.language}
                    />
                </Suspense>
                
                {/* Map Overlay Controls */}
                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-brand-panel/90 backdrop-blur p-2 rounded-lg shadow-lg z-[400] text-xs">
                   {selectedVillageData && (
                       <div>
                           <strong>Selected:</strong> {state.language === 'en' ? selectedVillageData.name : selectedVillageData.name_ta}
                       </div>
                   )}
                </div>
            </section>

            {/* Right Analytics */}
            <section className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-2 pb-20">
                <Suspense fallback={<div className="h-40 bg-gray-100 rounded animate-pulse"></div>}>
                    <AnalyticsPanel 
                        sensorData={state.selectedVillageId && sensorStream[`s_${state.selectedVillageId}_turb`] ? sensorStream[`s_${state.selectedVillageId}_turb`] : []}
                        healthData={healthData.filter(h => !state.selectedVillageId || h.villageId === state.selectedVillageId)}
                        lang={state.language}
                    />
                </Suspense>

                <Suspense fallback={<div className="h-40 bg-gray-100 rounded animate-pulse"></div>}>
                    <AlertsTable alerts={alerts} lang={state.language} />
                </Suspense>
            </section>

        </div>
      </main>
    </div>
  );
}

export default App;
