import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Droplets, ShoppingCart, Calculator } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const QuickActions = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const actions = [
        { icon: <Camera size={22} />, label: t('quick_actions.heal_crop'), path: '/pest-doctor', color: 'bg-rose-500', shadow: 'shadow-rose-500/30' },
        { icon: <Droplets size={22} />, label: t('quick_actions.soil_test'), path: '/soil-report', color: 'bg-blue-500', shadow: 'shadow-blue-500/30' },
        { icon: <ShoppingCart size={22} />, label: t('quick_actions.sell_crop'), path: '/crop-recommendation', color: 'bg-amber-500', shadow: 'shadow-amber-500/30' },
        { icon: <Calculator size={22} />, label: t('quick_actions.cost_calc'), path: '/schemes', color: 'bg-[#D38B28]', shadow: 'shadow-[#D38B28]/30' },
    ];

    return (
        <div className="glass-panel p-4 flex justify-around items-center gap-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl">
            {actions.map((action, index) => (
                <button
                    key={index}
                    onClick={() => navigate(action.path)}
                    className="flex flex-col items-center gap-2 group min-w-[70px]"
                >
                    <div className={`
                        w-14 h-14 rounded-2xl flex items-center justify-center text-white
                        transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-110
                        ${action.color} ${action.shadow} shadow-lg
                    `}>
                        {action.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 group-hover:text-[#D38B28] transition-colors">
                        {action.label}
                    </span>
                </button>
            ))}
        </div>
    );
};

export default QuickActions;
