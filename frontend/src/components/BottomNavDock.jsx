import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Bot, CloudSun, Store, LayoutGrid } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const BottomNavDock = () => {
    const { t } = useTranslation();

    const navItems = [
        { path: '/', icon: <Home size={22} />, label: t('dashboard') },
        { path: '/pest-doctor', icon: <Bug size={22} />, label: t('pest_doctor') },
        { path: '/more', icon: <MoreHorizontal size={22} />, label: t('more') }
    ];

    return (
        // Floating Dock Design - "Liquid Glass" Style
        <div className="fixed bottom-0 left-0 right-0 z-50">
            <div className="
                md:mb-6 md:mx-auto md:max-w-md md:rounded-full md:border md:border-white/20
                glass bg-white/80 dark:bg-black/80
                shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]
                pb-safe
             ">
                <div className="flex justify-around items-center h-16 md:h-14 px-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                relative p-2 rounded-xl flex flex-col items-center justify-center w-full
                                transition-all duration-300 ease-out
                                ${isActive
                                    ? 'text-[#D38B28] -translate-y-1'
                                    : 'text-[#382920]/60 dark:text-white/60 hover:text-[#382920] dark:hover:text-white'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    {/* Active Glow Indicator */}
                                    {isActive && (
                                        <span className="absolute inset-0 bg-[#D38B28]/10 rounded-xl blur-sm -z-10"></span>
                                    )}

                                    {item.icon}

                                    {/* Animated Label */}
                                    <span className={`
                                        text-[10px] font-bold mt-1 transition-all duration-300
                                        ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75 hidden md:block'}
                                    `}>
                                        {item.label}
                                    </span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BottomNavDock;
