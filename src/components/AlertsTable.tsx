import React from 'react';
import { AlertRecord, Language } from '../../types';
import { TRANSLATIONS } from '../constants';
import { AlertTriangle, CheckCircle, Send } from 'lucide-react';
import { formatDate } from '../utils/helpers';

interface AlertsTableProps {
  alerts: AlertRecord[];
  lang: Language;
}

const AlertsTable: React.FC<AlertsTableProps> = ({ alerts, lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="bg-white dark:bg-brand-panel rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800 dark:text-white">{t.alerts}</h3>
        <button className="text-xs bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full hover:bg-brand-primary/20 transition">
          {t.send_alert}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">{t.last_updated}</th>
              <th className="px-6 py-3">{t.village}</th>
              <th className="px-6 py-3">{t.source}</th>
              <th className="px-6 py-3">Message</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id} className="bg-white border-b dark:bg-brand-panel dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-6 py-4 font-mono text-xs">{formatDate(alert.timestamp)}</td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                  {alert.villageId}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs rounded-full border border-gray-200 dark:border-gray-600">
                    {alert.source}
                  </span>
                </td>
                <td className="px-6 py-4 max-w-xs truncate">
                  {lang === 'en' ? alert.message_en : alert.message_ta}
                </td>
                <td className="px-6 py-4">
                  {alert.acknowledged ? (
                    <span className="flex items-center text-green-500 text-xs gap-1">
                      <CheckCircle className="w-3 h-3" /> {t.acknowledged}
                    </span>
                  ) : (
                    <span className="flex items-center text-red-500 text-xs gap-1 animate-pulse">
                      <AlertTriangle className="w-3 h-3" /> {t.action_required}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <button className="text-brand-primary hover:text-white hover:bg-brand-primary p-1 rounded transition">
                    <Send className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertsTable;
