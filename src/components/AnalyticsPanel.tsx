import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Battery, Droplets, Thermometer } from 'lucide-react';
import { SensorReading, HealthReport, Language } from '../../types';
import { TRANSLATIONS } from '../constants';

interface AnalyticsPanelProps {
  sensorData: SensorReading[];
  healthData: HealthReport[];
  lang: Language;
}

const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ sensorData, healthData, lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-700">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start">
            <div className="text-gray-500 text-xs uppercase font-semibold">{t.turbidity}</div>
            <Droplets className="w-4 h-4 text-brand-primary" />
          </div>
          <div className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
             {sensorData.length > 0 ? sensorData[sensorData.length-1].value.toFixed(1) : '--'} 
             <span className="text-xs text-gray-400 font-normal ml-1">NTU</span>
          </div>
        </div>
        
        <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start">
            <div className="text-gray-500 text-xs uppercase font-semibold">{t.ph}</div>
            <Activity className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
             7.2 <span className="text-xs text-gray-400 font-normal ml-1">pH</span>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-start">
            <div className="text-gray-500 text-xs uppercase font-semibold">{t.alerts}</div>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            </div>
            <div className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">2</div>
        </div>

        <div className="bg-white dark:bg-brand-panel p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
             <div className="flex justify-between items-start">
            <div className="text-gray-500 text-xs uppercase font-semibold">Sensor Health</div>
            <Battery className="w-4 h-4 text-gray-500" />
            </div>
            <div className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">98%</div>
        </div>
      </div>

      {/* Sensor Chart */}
      <div className="bg-white dark:bg-brand-panel p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-64">
        <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Real-time Turbidity</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sensorData}>
            <XAxis dataKey="timestamp" tick={false} />
            <YAxis domain={[0, 15]} hide />
            <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                labelFormatter={() => ''}
            />
            <Line type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={3} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Disease Trend */}
      <div className="bg-white dark:bg-brand-panel p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-64">
        <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">{t.disease_trends}</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={healthData}>
            <defs>
              <linearGradient id="colorFever" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={false} />
            <YAxis />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}/>
            <Area type="monotone" dataKey="fever" stroke="#ef4444" fillOpacity={1} fill="url(#colorFever)" />
            <Area type="monotone" dataKey="diarrhea" stroke="#eab308" fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
