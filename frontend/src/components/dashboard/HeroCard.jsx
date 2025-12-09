import React from 'react';
import { Leaf, ArrowRight, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useNavigate } from 'react-router-dom';

const HeroCard = ({ user }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-500 to-teal-700 text-white min-h-[220px] p-8 lg:p-12 shadow-2xl shadow-emerald-500/30">
            {/* Decorative Background Patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-900/20 rounded-full blur-2xl translate-y-8 -translate-x-8"></div>

            <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                    <div className="flex items-center gap-2 mb-4 opacity-90">
                        <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <Sun size={12} className="text-amber-300" /> {t('hero_card.morning_update')}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">
                        {t('hero_card.namaste')}, {user?.name?.split(' ')[0] || t('hero_card.default_farmer_name')}! 🌾
                    </h1>
                    <p className="text-emerald-100 text-lg max-w-lg leading-relaxed opacity-90">
                        {t('hero_card.soil_moisture_msg')}
                    </p>
                </div>

                <div className="mt-8 flex gap-4">
                    <button
                        onClick={() => navigate('/agent')}
                        className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors shadow-lg active:scale-95 flex items-center gap-2"
                    >
                        {t('hero_card.check_advisory')} <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroCard;
