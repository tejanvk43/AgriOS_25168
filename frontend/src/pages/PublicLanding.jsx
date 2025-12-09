import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sprout, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PublicLanding = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-[#FBF7F0] dark:bg-[#1A1A1A] text-[#382920] dark:text-[#F3F6F1] overflow-x-hidden font-body">

            {/* --- HERO SECTION --- */}
            <header className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
                {/* Background Blobs - Liquid Glass Theme */}
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#D38B28]/10 blur-[120px] rounded-full mix-blend-multiply animate-float"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#382920]/10 blur-[100px] rounded-full mix-blend-multiply animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none"></div>

                <div className="relative z-10 max-w-5xl text-center space-y-8">
                    <div className="inline-block glass-panel px-6 py-2 rounded-full mb-4 animate-fade-in border border-[#A1B9CD]/30">
                        <span className="text-[#D38B28] font-bold text-sm tracking-wider uppercase">{t('landing.badge')}</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-display font-black leading-tight tracking-tight animate-slide-up">
                        {t('landing.hero_title_1')} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D38B28] to-[#B57522]">{t('landing.hero_title_2')}</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[#382920]/70 dark:text-[#A1B9CD] max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {t('landing.hero_desc')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Link to="/login" className="btn-primary px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl shadow-[#D38B28]/30 flex items-center justify-center gap-3 group hover:scale-105 transition-transform">
                            {t('landing.get_started')} <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/about" className="px-10 py-5 rounded-2xl text-xl font-bold border-2 border-[#382920]/10 hover:border-[#D38B28] hover:bg-[#D38B28]/5 transition-all flex items-center justify-center">
                            {t('landing.learn_more')}
                        </Link>
                    </div>
                </div>
            </header>

            {/* --- FEATURES GRID --- */}
            <section className="py-32 px-6 relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: Sprout, title: t('landing.features.crop_doctor_title'), desc: t('landing.features.crop_doctor_desc'), color: "text-[#D38B28]" },
                        { icon: TrendingUp, title: t('landing.features.market_title'), desc: t('landing.features.market_desc'), color: "text-[#382920]" },
                        { icon: ShieldCheck, title: t('landing.features.land_title'), desc: t('landing.features.land_desc'), color: "text-[#B45309]" }
                    ].map((feature, idx) => (
                        <div key={idx} className="glass-panel p-10 rounded-[2.5rem] hover:border-[#D38B28]/30 transition-all duration-500 hover:-translate-y-2 group">
                            <div className={`w-20 h-20 ${feature.color} bg-current/10 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                <feature.icon size={40} className={feature.color} />
                            </div>
                            <h3 className="text-3xl font-display font-bold mb-4">{feature.title}</h3>
                            <p className="text-[#A1B9CD] text-lg leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- STATISTICS / SOCIAL PROOF --- */}
            <section className="py-20 bg-[#382920] text-[#FBF7F0] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
                    <div>
                        <div className="text-5xl font-display font-black text-[#D38B28] mb-2">10k+</div>
                        <div className="text-white/60 font-bold uppercase tracking-wider text-sm">{t('landing.stats.farmers')}</div>
                    </div>
                    <div>
                        <div className="text-5xl font-display font-black text-[#D38B28] mb-2">50+</div>
                        <div className="text-white/60 font-bold uppercase tracking-wider text-sm">{t('landing.stats.crops')}</div>
                    </div>
                    <div>
                        <div className="text-5xl font-display font-black text-[#D38B28] mb-2">₹2Cr</div>
                        <div className="text-white/60 font-bold uppercase tracking-wider text-sm">{t('landing.stats.value')}</div>
                    </div>
                    <div>
                        <div className="text-5xl font-display font-black text-[#D38B28] mb-2">12</div>
                        <div className="text-white/60 font-bold uppercase tracking-wider text-sm">{t('landing.stats.languages')}</div>
                    </div>
                </div>
            </section>

            {/* --- CTA FOOTER --- */}
            <footer className="py-32 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-display font-bold mb-8">{t('landing.cta.title')}</h2>
                    <p className="text-xl text-[#382920]/60 dark:text-[#A1B9CD] mb-12">
                        {t('landing.cta.desc')}
                    </p>
                    <Link to="/register" className="btn-primary px-12 py-6 rounded-full text-2xl font-bold inline-flex items-center gap-3 shadow-2xl shadow-[#D38B28]/40 hover:scale-105 transition-transform">
                        {t('landing.cta.button')} <Users size={24} />
                    </Link>
                </div>
            </footer>

        </div>
    );
};

export default PublicLanding;
