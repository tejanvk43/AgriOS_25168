import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Sprout, FlaskConical, Users, BookOpen,
    HelpCircle, Settings, LogOut, Globe, Moon, Sun,
    LayoutDashboard, Store, CloudSun
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const More = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { isDarkMode, toggleTheme } = useTheme();
    const { logout } = useAuth();

    const changeLanguage = (lang) => { i18n.changeLanguage(lang); localStorage.setItem('language', lang); };

    const menuItems = [
        { icon: <Bot size={24} />, label: t('ai_agent'), path: '/agent', color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { icon: <FlaskConical size={24} />, label: t('pest_doctor'), path: '/pest-doctor', color: 'text-pink-500', bg: 'bg-pink-500/10' },
        { icon: <Sprout size={24} />, label: 'Crop Advice', path: '/crop-recommendation', color: 'text-green-500', bg: 'bg-green-500/10' },
        { icon: <Users size={24} />, label: 'Community', path: '/community', color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { icon: <BookOpen size={24} />, label: 'Schemes', path: '/schemes', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
        { icon: <Settings size={24} />, label: 'Training', path: '/training', color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { icon: <HelpCircle size={24} />, label: 'Help', path: '/help', color: 'text-teal-500', bg: 'bg-teal-500/10' },
    ];

    return (
        <div className="pb-24 px-4 pt-8 max-w-3xl mx-auto">
            <h1 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-8">More <span className="text-[#D38B28]">Options</span></h1>

            {/* Quick Settings */}
            <div className="glass-panel p-8 rounded-[2.5rem] mb-8">
                <h2 className="text-xs font-bold text-[#A1B9CD] uppercase tracking-widest mb-6">Preferences</h2>

                {/* Language */}
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-[#A1B9CD]/10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#382920]/5 dark:bg-white/5 rounded-2xl">
                            <Globe size={24} className="text-[#382920] dark:text-[#A1B9CD]" />
                        </div>
                        <span className="font-bold text-[#382920] dark:text-[#F3F6F1] text-lg">App Language</span>
                    </div>
                    <div className="flex gap-2">
                        {['en', 'hi', 'te'].map(lang => (
                            <button
                                key={lang}
                                onClick={() => changeLanguage(lang)}
                                className={`w-10 h-10 rounded-xl text-sm font-bold uppercase transition-all ${i18n.language === lang
                                    ? 'bg-[#D38B28] text-white shadow-lg'
                                    : 'bg-[#382920]/5 dark:bg-white/5 text-[#A1B9CD] hover:bg-[#D38B28]/10'
                                    }`}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Theme */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#382920]/5 dark:bg-white/5 rounded-2xl">
                            {isDarkMode ? <Moon size={24} className="text-blue-400" /> : <Sun size={24} className="text-[#D38B28]" />}
                        </div>
                        <span className="font-bold text-[#382920] dark:text-[#F3F6F1] text-lg">Dark Mode</span>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ${isDarkMode ? 'bg-[#382920]' : 'bg-[#A1B9CD]/30'}`}
                    >
                        <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
                {menuItems.map((item, idx) => (
                    <button
                        key={idx}
                        onClick={() => navigate(item.path)}
                        className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-[#D38B28]/30 transition-all hover:scale-105 active:scale-95 group"
                    >
                        <div className={`p-4 rounded-2xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                            {item.icon}
                        </div>
                        <span className="font-bold text-sm text-[#382920] dark:text-[#F3F6F1]">{item.label}</span>
                    </button>
                ))}
            </div>

            <button
                onClick={logout}
                className="w-full py-5 rounded-2xl bg-red-500/10 text-red-500 font-bold flex items-center justify-center gap-3 hover:bg-red-500 hover:text-white transition-all shadow-none hover:shadow-xl hover:shadow-red-500/20"
            >
                <LogOut size={22} /> Logout
            </button>
        </div>
    );
};

export default More;
