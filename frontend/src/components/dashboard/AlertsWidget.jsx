import React from 'react';
import { Bell, AlertTriangle, CheckCircle, ChevronRight, Speaker } from 'lucide-react';

import { useTranslation } from 'react-i18next';

const AlertsWidget = () => {
    const { t } = useTranslation();

    const alerts = [
        { id: 1, type: 'warning', message: t('dashboard_widgets.mock_alert_rain'), time: '2h ago' },
        { id: 2, type: 'success', message: t('dashboard_widgets.mock_alert_subsidy'), time: '1d ago' },
        { id: 3, type: 'info', message: t('dashboard_widgets.mock_alert_market'), time: '1d ago' },
    ];

    return (
        <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                        <Bell size={18} className="text-rose-500" />
                    </div>
                    {t('dashboard_widgets.alerts_title')}
                </h3>
                <span className="bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg shadow-rose-500/30">{t('dashboard_widgets.new_count', { count: 3 })}</span>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => (
                    <div key={alert.id} className="group flex gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-900 transition-all hover:-translate-y-1 cursor-pointer">
                        <div className={`
                            shrink-0 w-10 h-10 rounded-full flex items-center justify-center 
                            ${alert.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                                alert.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                                    'bg-blue-100 text-blue-600'}
                        `}>
                            {alert.type === 'warning' ? <AlertTriangle size={18} /> :
                                alert.type === 'success' ? <CheckCircle size={18} /> :
                                    <Speaker size={18} />}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-tight mb-1 group-hover:text-rose-500 transition-colors">
                                {alert.message}
                            </p>
                            <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{alert.time}</p>
                        </div>
                        <ChevronRight size={16} className="text-slate-300 self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                {t('dashboard_widgets.view_notifications')}
            </button>
        </div>
    );
};

export default AlertsWidget;
