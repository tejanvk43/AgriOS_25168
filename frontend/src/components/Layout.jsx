import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Menu, X, LogOut, Sun, Moon,
    LayoutDashboard, CloudSun, Store, Bot, LayoutGrid, Leaf, Sprout, FlaskConical, Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from './Loader';
import logo from '../assets/logo.png';

const Layout = () => {
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    // Simulate page loading on route change
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 800); // 0.8s load time
        return () => clearTimeout(timer);
    }, [location.pathname]);

    // Consolidated Navigation Items
    const navItems = [
        { path: '/', icon: <LayoutDashboard size={20} />, label: t('dashboard') },
        { path: '/agent', icon: <Bot size={20} />, label: t('ai_agent') || 'AI Agent' },
        { path: '/crop-recommendation', icon: <Sprout size={20} />, label: t('crop_detection') || 'Crops' },
        { path: '/pest-doctor', icon: <FlaskConical size={20} />, label: t('pest_doctor') || 'Doctor' },
    ];

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
    };

    const languages = [
        { code: 'en', label: 'English' }, { code: 'hi', label: 'हिंदी' }, { code: 'te', label: 'తెలుగు' },
        { code: 'bn', label: 'বাংলা' }, { code: 'ta', label: 'தமிழ்' }, { code: 'mr', label: 'मराठी' },
        { code: 'gu', label: 'ગુજરાતી' }, { code: 'kn', label: 'ಕನ್ನಡ' }, { code: 'ml', label: 'മലയാളം' },
        { code: 'pa', label: 'ਪੰਜਾਬੀ' }, { code: 'or', label: 'ଓଡ଼ିଆ' }
    ];

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col overflow-hidden relative selection:bg-[#D38B28] selection:text-white">

            {/* Global Loader */}
            <Loader isLoading={loading} />

            {/* --- DESKTOP FLOATING HEADER (Visible on lg screens) --- */}
            <header className="hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl">
                <nav className="w-full glass-panel !rounded-full !bg-[rgb(var(--color-surface),0.7)] dark:!bg-[#0F172A]/80 px-6 py-3 flex items-center justify-between transition-all duration-300 shadow-xl border border-white/40 dark:border-white/10">

                    {/* Brand */}
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                        <img src={logo} alt="AgriOS Logo" className="w-10 h-10 rounded-full shadow-lg" />
                        <div>
                            <h1 className="text-lg font-display font-bold tracking-tight text-[#382920] dark:text-white">Agri<span className="text-[#D38B28]">OS</span></h1>
                        </div>
                    </div>

                    {/* Central Nav Links */}
                    <div className="flex items-center gap-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `
                                    flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200
                                    ${isActive
                                        ? 'bg-gradient-to-r from-[#D38B28] to-[#F59E0B] text-white font-bold shadow-md shadow-[#D38B28]/20'
                                        : 'text-[#382920]/70 dark:text-slate-400 hover:text-[#D38B28] dark:hover:text-[#F59E0B] hover:bg-[#FBF7F0] dark:hover:bg-slate-700/50'}
                                `}
                            >
                                {item.icon}
                                <span className="text-sm font-medium">{item.label}</span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-4">
                        {/* Language Selector */}
                        <div className="relative group hidden lg:block">
                            <button className="flex items-center gap-2 bg-[#FBF7F0] dark:bg-slate-800 px-3 py-2 rounded-full border border-[rgba(var(--glass-border),0.2)] hover:border-[#D38B28] transition-colors">
                                <span className="text-xs font-bold uppercase w-5 text-center text-[#382920] dark:text-white">{i18n.language}</span>
                            </button>
                            <div className="absolute right-0 top-full pt-2 w-48 hidden group-hover:block hover:block z-50 animate-in fade-in slide-in-from-top-2">
                                <div className="glass-panel p-2 max-h-96 overflow-y-auto custom-scrollbar">
                                    <div className="grid grid-cols-1 gap-1">
                                        {languages.map(lang => (
                                            <button
                                                key={lang.code}
                                                onClick={() => changeLanguage(lang.code)}
                                                className={`px-3 py-2 text-sm text-left rounded-xl transition-all flex items-center justify-between ${i18n.language === lang.code
                                                    ? 'bg-[#D38B28] text-white font-bold'
                                                    : 'hover:bg-[#FBF7F0] dark:hover:bg-slate-700 text-[#382920] dark:text-slate-200'
                                                    }`}
                                            >
                                                <span>{lang.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700 hidden lg:block"></div>

                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-[#FBF7F0] dark:hover:bg-slate-800 transition-colors text-[#382920] dark:text-slate-300">
                            {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-[#382920]" />}
                        </button>

                        <div className="relative group">
                            {user ? (
                                <>
                                    <button className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-[#FBF7F0] dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-[#D38B28]/30">
                                        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white bg-gradient-to-br from-[#D38B28] to-[#B45309] shadow-md">
                                            {user.name?.charAt(0) || 'U'}
                                        </div>
                                    </button>
                                    <div className="absolute right-0 top-full pt-2 w-64 hidden group-hover:block hover:block z-50 animate-in fade-in slide-in-from-top-2">
                                        <div className="glass-panel p-4 bg-white/95 dark:bg-slate-900/95">
                                            <div className="mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                                                <p className="text-base font-bold text-[#382920] dark:text-white">{user.name}</p>
                                                <p className="text-xs text-[#382920]/60 dark:text-slate-400 truncate">{user.mobileNumber}</p>
                                            </div>
                                            <button
                                                onClick={() => { logout(); navigate('/'); }}
                                                className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl text-sm font-bold transition-colors"
                                            >
                                                <LogOut size={18} /> {t('logout')}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <button
                                    onClick={() => navigate('/login')}
                                    className="px-6 py-2.5 bg-gradient-to-r from-[#D38B28] to-[#F59E0B] text-white rounded-full text-sm font-bold shadow-lg shadow-[#D38B28]/30 transition-all hover:scale-105 active:scale-95 hover:shadow-[#D38B28]/50"
                                >
                                    {t('login')}
                                </button>
                            )}
                        </div>
                    </div>
                </nav>
            </header>


            {/* --- MAIN CONTENT AREA --- */}
            <main className="flex-1 min-w-0 relative h-screen overflow-y-auto overflow-x-hidden scrollbar-hide pt-0 lg:pt-24">
                {/* Mobile Header (Hidden on Desktop) */}
                <header className="lg:hidden sticky top-0 z-40 bg-[rgba(var(--color-surface),0.8)] dark:bg-slate-900/80 backdrop-blur-xl border-b border-[rgba(var(--glass-border),0.2)] dark:border-slate-800 px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#D38B28] to-[#B45309]">
                            <Leaf className="text-white" size={18} />
                        </div>
                        <span className="font-bold text-lg text-[#382920] dark:text-white">Agri<span className="text-[#D38B28]">OS</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={toggleTheme} className="p-2 rounded-full bg-[#FBF7F0] dark:bg-slate-800 text-[#382920] dark:text-slate-300">
                            {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
                        </button>
                    </div>
                </header>

                <div className="p-4 lg:p-8 w-full pb-28 lg:pb-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} // smooth ease-out-quart
                            className="w-full max-w-7xl mx-auto"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Mobile Bottom Dock (Hidden on Desktop) */}
                <div className="lg:hidden fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none">
                    <nav className="glass-panel mx-auto max-w-sm flex justify-around p-2 pointer-events-auto bg-[rgba(var(--color-surface),0.9)] dark:bg-slate-900/90 shadow-2xl shadow-[#D38B28]/10 border-[#D38B28]/20">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `
                                    p-3 rounded-2xl transition-all duration-300 relative
                                    ${isActive ? 'text-[#D38B28] -translate-y-4 bg-white dark:bg-slate-800 shadow-xl shadow-[#D38B28]/20 ring-4 ring-[#D38B28]/10' : 'text-[#382920]/60 dark:text-slate-500 hover:text-[#D38B28]'}
                                `}
                            >
                                {({ isActive }) => (
                                    <>
                                        {item.icon}
                                        {isActive && (
                                            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D38B28] rounded-full"></span>
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </main>
        </div>
    );
};

export default Layout;
