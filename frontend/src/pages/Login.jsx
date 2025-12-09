import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, ArrowRight, Phone, Lock, Sprout } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo.png';

const Login = () => {
    const { t } = useTranslation();
    const [mobileNumber, setMobileNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await login(mobileNumber, password);
        setLoading(false);
        if (result.success) navigate('/');
        else setError(result.message);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#F0FDFA] dark:bg-[#0F172A]">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>

            <div className="flex w-full max-w-4xl glass-panel p-0 overflow-hidden shadow-2xl relative z-10 min-h-[600px]">
                {/* Left Side - Visual */}
                <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-emerald-600 to-teal-800 text-white overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                            <Leaf size={24} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-display font-bold mb-4">{t('login_page.welcome_back')}</h2>
                        <p className="text-emerald-100/80 text-lg leading-relaxed">
                            {t('login_page.subtitle')}
                        </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-2 gap-4">
                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                            <Sprout className="mb-2 text-emerald-300" />
                            <p className="text-2xl font-bold">98%</p>
                            <p className="text-xs text-emerald-100/60 uppercase tracking-wider">{t('login_page.analysis_accuracy')}</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-white/40 dark:bg-slate-900/40 relative">
                    <div className="mb-8">
                        <div className="flex justify-center mb-4">
                            <img src={logo} alt="AgriOS Logo" className="w-16 h-16 rounded-full shadow-lg" />
                        </div>
                        <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-white mb-2">{t('login_page.login_to')} <span className="text-[#D38B28]">AgriOS</span></h2>
                        <p className="text-slate-500 dark:text-slate-400">{t('login_page.enter_credentials')}</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold flex items-center gap-2 animate-shake">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t('login_page.mobile_number_label')}</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    required
                                    value={mobileNumber}
                                    onChange={(e) => setMobileNumber(e.target.value)}
                                    className="input-glass pl-12"
                                    placeholder="9876543210"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between ml-1">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('login_page.password_label')}</label>
                                <a href="#" className="text-xs font-bold text-emerald-500 hover:text-emerald-600">{t('login_page.forgot_password')}</a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-glass pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-4 text-lg"
                        >
                            {loading ? t('login_page.authenticating') : <span className="flex items-center gap-2">{t('login_page.login_button')} <ArrowRight size={20} /></span>}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {t('login_page.no_account')}{' '}
                            <span
                                onClick={() => navigate('/register')}
                                className="font-bold text-emerald-500 hover:text-emerald-600 cursor-pointer underline decoration-2 decoration-transparent hover:decoration-emerald-500 transition-all"
                            >
                                {t('login_page.register_now')}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
