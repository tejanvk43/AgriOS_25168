import React from 'react';
import { Droplets, ThermometerSun, Leaf, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useNavigate } from 'react-router-dom';

const FieldStatusCard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <div className="h-full bg-white/60 dark:bg-slate-800/60 p-6 rounded-[2.5rem] border border-white/40 dark:border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-2xl font-display font-bold text-slate-800 dark:text-white">{t('dashboard_widgets.field_status')}</h3>
                    <p className="text-slate-500 text-sm font-medium">{t('dashboard_widgets.live_sensor')}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
            </div>

            <div className="space-y-6 flex-1">
                {/* Moisture */}
                <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                        <Droplets size={24} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-slate-400 font-bold uppercase">{t('dashboard_widgets.soil_moisture')}</p>
                        <div className="flex justify-between items-end">
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">42%</h4>
                            <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-md">{t('dashboard_widgets.level_optimal')}</span>
                        </div>
                    </div>
                </div>

                {/* Nitrogen */}
                <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-500">
                        <Leaf size={24} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-slate-400 font-bold uppercase">{t('dashboard_widgets.nitrogen')}</p>
                        <div className="flex justify-between items-end">
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">{t('dashboard_widgets.level_high')}</h4>
                            <span className="text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-md">{t('dashboard_widgets.needs_attn')}</span>
                        </div>
                    </div>
                </div>

                {/* Temp */}
                <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
                        <ThermometerSun size={24} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-slate-400 font-bold uppercase">{t('dashboard_widgets.soil_temp')}</p>
                        <div className="flex justify-between items-end">
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">24°C</h4>
                            <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-md">{t('dashboard_widgets.level_good')}</span>
                        </div>
                    </div>
                </div>
            </div>

            <button
                onClick={() => navigate('/soil-report')}
                className="w-full mt-6 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
                {t('dashboard_widgets.view_analysis')} <ArrowUpRight size={18} />
            </button>
        </div>
    );
};

export default FieldStatusCard;
