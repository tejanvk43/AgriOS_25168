import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, ExternalLink, AlertCircle, Award } from 'lucide-react';
import { getSchemes } from '../services/api';
import { useTranslation } from 'react-i18next';

const Schemes = () => {
    const { t } = useTranslation();
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchemes = async () => {
            try {
                const data = await getSchemes();
                setSchemes(data);
            } catch (error) {
                console.error("Failed to fetch schemes", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSchemes();
    }, []);

    return (
        <div className="max-w-4xl mx-auto pb-24 space-y-8 pt-8">
            <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1]">{t('schemes_title')}</h2>

            {loading ? (
                <div className="p-12 text-center text-[#A1B9CD] flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-[#D38B28]/30 border-t-[#D38B28] rounded-full animate-spin"></div>
                    {t('loading_schemes')}
                </div>
            ) : (
                <div className="grid gap-8">
                    {schemes.length > 0 ? schemes.map((scheme) => (
                        <div key={scheme.id} className="glass-panel p-0 rounded-3xl overflow-hidden hover:border-[#D38B28]/40 transition-colors group">
                            {/* Header Gradient */}
                            <div className="bg-gradient-to-r from-[#382920] to-[#5D4037] p-6 relative">
                                <div className={`absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md ${scheme.status === 'Eligible' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                                        scheme.status === 'Applied' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                                            'bg-white/10 text-white/50 border border-white/10'
                                    }`}>
                                    {scheme.status === 'Eligible' ? t('status_eligible') : scheme.status === 'Applied' ? t('status_applied') : scheme.status}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2 pr-24 leading-tight">{scheme.name}</h3>
                            </div>

                            <div className="p-8">
                                <p className="text-[#382920]/80 dark:text-[#A1B9CD] mb-6 leading-relaxed text-lg">{scheme.description}</p>

                                <div className="flex flex-wrap gap-6 mb-8 text-sm">
                                    <div className="flex items-center gap-3 bg-[#382920]/5 dark:bg-white/5 px-4 py-3 rounded-xl border border-[#A1B9CD]/10">
                                        <div className="p-1 bg-green-500/10 rounded-full"><CheckCircle size={18} className="text-green-500" /></div>
                                        <div>
                                            <span className="block text-xs font-bold uppercase text-[#A1B9CD] tracking-wider mb-0.5">{t('eligibility_label')}</span>
                                            <span className="font-bold text-[#382920] dark:text-[#F3F6F1]">{scheme.eligibility}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 bg-[#382920]/5 dark:bg-white/5 px-4 py-3 rounded-xl border border-[#A1B9CD]/10">
                                        <div className="p-1 bg-[#D38B28]/10 rounded-full"><AlertCircle size={18} className="text-[#D38B28]" /></div>
                                        <div>
                                            <span className="block text-xs font-bold uppercase text-[#A1B9CD] tracking-wider mb-0.5">{t('deadline_label')}</span>
                                            <span className="font-bold text-[#382920] dark:text-[#F3F6F1]">{scheme.deadline}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex-1 py-4 bg-[#D38B28] text-white rounded-2xl hover:bg-[#B57522] transition font-bold shadow-lg shadow-[#D38B28]/20 active:scale-95">
                                        {scheme.status === 'Applied' ? t('track_application') : t('apply_now')}
                                    </button>
                                    <button className="px-6 py-4 border border-[#A1B9CD]/30 rounded-2xl hover:bg-[#382920]/5 dark:hover:bg-white/5 transition text-[#382920] dark:text-[#A1B9CD] group/btn">
                                        <ExternalLink size={24} className="group-hover/btn:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="glass-panel p-12 text-center text-[#A1B9CD] flex flex-col items-center gap-4">
                            <Award size={48} className="opacity-20" />
                            <p>{t('no_schemes')}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Schemes;
