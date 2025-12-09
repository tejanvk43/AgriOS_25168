import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import HeroCard from '../components/dashboard/HeroCard';
import QuickActions from '../components/dashboard/QuickActions';
import WeatherWidget from '../components/dashboard/WeatherWidget';
import MyCropsWidget from '../components/dashboard/MyCropsWidget';
import AlertsWidget from '../components/dashboard/AlertsWidget';
import FieldStatusCard from '../components/Home/FieldStatusCard';
import ScrollReveal from '../components/ScrollReveal';

const Home = () => {
    const { user } = useAuth();
    const { t } = useTranslation();

    return (
        <div className="space-y-8 pb-24 lg:pb-0">
            {/* 1. Hero Section - Welcome & Status */}
            <ScrollReveal direction="down">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <HeroCard user={user} />
                    </div>
                    <div className="lg:col-span-1">
                        <FieldStatusCard />
                    </div>
                </div>
            </ScrollReveal>

            {/* 2. Quick Actions Bar - Floating Glass */}
            <ScrollReveal delay={0.2} direction="up">
                <div className="relative z-10 -mt-4 mx-2">
                    <QuickActions />
                </div>
            </ScrollReveal>

            {/* 3. Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Left Column: Weather & Crops */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Weather - Large Feature */}
                    <ScrollReveal delay={0.3} direction="left">
                        <WeatherWidget />
                    </ScrollReveal>

                    {/* My Crops - Detailed List */}
                    <ScrollReveal delay={0.4} direction="up">
                        <div className="glass-panel p-6 lg:p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-display font-bold text-[#382920] dark:text-white">
                                    {t('my_crops')}
                                </h3>
                                <button className="text-xs font-bold text-[#D38B28] hover:text-[#B45309] uppercase tracking-wider px-3 py-1.5 rounded-lg hover:bg-[#FBF7F0] dark:hover:bg-[#D38B28]/10 transition-colors">
                                    {t('my_crops_widget.view_all')}
                                </button>
                            </div>
                            <MyCropsWidget />
                        </div>
                    </ScrollReveal>
                </div>

                {/* Right Column: Alerts & AI Suggestions */}
                <div className="lg:col-span-4 space-y-8">
                    <ScrollReveal delay={0.5} direction="right">
                        <AlertsWidget />
                    </ScrollReveal>

                    {/* Market Ticker Placeholder */}
                    <ScrollReveal delay={0.6} direction="up">
                        <div className="glass-panel p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-[#D38B28]/20">
                            <h3 className="text-lg font-bold text-[#382920] dark:text-orange-200 mb-2">{t('market_trends.title')}</h3>
                            <div className="space-y-3">
                                {[
                                    `${t('crop_wheat')}: ₹2100 (+2%)`,
                                    `${t('crop_rice')}: ₹1950 (-1%)`,
                                    `${t('crop_cotton')}: ₹6200 (${t('stable')})`
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 border-b border-[#D38B28]/10 pb-2 last:border-0">
                                        <span>{item.split(':')[0]}</span>
                                        <span className={item.includes('+') ? 'text-green-600' : item.includes('-') ? 'text-red-500' : 'text-slate-500'}>
                                            {item.split(':')[1]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
};

export default Home;
