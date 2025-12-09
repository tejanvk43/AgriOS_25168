import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bot, CloudSun, Store, Leaf, BookOpen, Users } from 'lucide-react';

const QuickActionGrid = () => {
    const { t } = useTranslation();

    // Unique "Squircle" design with vibrant iconography
    // Standing out from generic round/square buttons
    const actions = [
        { icon: <Bot size={26} />, label: t('ask_ai'), path: '/agent', bg: 'bg-indigo-50 dark:bg-indigo-900/20', color: 'text-indigo-600 dark:text-indigo-400' },
        { icon: <CloudSun size={26} />, label: t('weather'), path: '/weather', bg: 'bg-sky-50 dark:bg-sky-900/20', color: 'text-sky-600 dark:text-sky-400' },
        { icon: <Leaf size={26} />, label: t('soil'), path: '/soil-report', bg: 'bg-emerald-50 dark:bg-emerald-900/20', color: 'text-emerald-600 dark:text-emerald-400' },
        { icon: <BookOpen size={26} />, label: t('schemes'), path: '/schemes', bg: 'bg-purple-50 dark:bg-purple-900/20', color: 'text-purple-600 dark:text-purple-400' },
        { icon: <Users size={26} />, label: t('community'), path: '/community', bg: 'bg-pink-50 dark:bg-pink-900/20', color: 'text-pink-600 dark:text-pink-400' },
    ];

    return (
        <div className="flex gap-6">
            {actions.map((action, index) => (
                <Link
                    key={index}
                    to={action.path}
                    className="flex flex-col items-center gap-2 group min-w-[4rem]"
                >
                    <div className={`
                        w-16 h-16 rounded-[1.2rem] flex items-center justify-center
                        ${action.bg} ${action.color}
                        shadow-sm border border-transparent hover:border-current hover:scale-110
                        transition-all duration-300 ease-spring
                    `}>
                        {action.icon}
                    </div>
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                        {action.label}
                    </span>
                </Link>
            ))}
        </div>
    );
};

export default QuickActionGrid;
