import React, { useState } from 'react';
import { Sprout, TrendingUp, IndianRupee, Calendar, ArrowRight, Loader2, Search, Printer } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const CropRecommendation = () => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [analyzingImage, setAnalyzingImage] = useState(false);
    const [recommendations, setRecommendations] = useState(null);
    const [marketInsight, setMarketInsight] = useState('');

    const [budget, setBudget] = useState(50000);
    const [customCrop, setCustomCrop] = useState('');
    const [soilData, setSoilData] = useState({ n: '', p: '', k: '', ph: '' });

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAnalyzingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/ai/extract-soil', formData, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
            });
            if (res.data) setSoilData({ n: res.data.n || '', p: res.data.p || '', k: res.data.k || '', ph: res.data.ph || '' });
        } catch (error) { console.error("Extraction Error", error); }
        finally { setAnalyzingImage(false); }
    };

    const handleAnalyze = async () => {
        setStep(2); setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/ai/recommend', {
                soilData,
                budget,
                customCrop,
                landId: user?.landRecords?.[0]?.id,
                language: i18n.language // Pass selected language
            }, { headers: { Authorization: `Bearer ${token}` } });
            setRecommendations(res.data.recommendations);
            setMarketInsight(res.data.market_insight);
            setStep(3);
        } catch (error) { setLoading(false); setStep(1); }
        finally { setLoading(false); }
    };

    return (
        <div className="max-w-6xl mx-auto pb-24 px-4">
            {/* Header */}
            <div className="text-center mb-12 pt-8">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-4">
                    {t('crop_recommendation.title_smart')} <span className="text-[#D38B28]">{t('crop_recommendation.title_recommendation')}</span>
                </h1>
                <p className="text-[#382920]/60 dark:text-[#A1B9CD] max-w-2xl mx-auto text-lg leading-relaxed">
                    {t('crop_recommendation.subtitle')}
                </p>
            </div>

            {/* STEP 1: INPUTS */}
            {step === 1 && (
                <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-[3rem] animate-fade-in">
                    <div className="mb-10 flex items-center gap-4 border-b border-[#A1B9CD]/20 pb-6">
                        <div className="p-4 bg-[#D38B28]/10 rounded-2xl">
                            <Sprout className="w-8 h-8 text-[#D38B28]" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#382920] dark:text-[#F3F6F1]">{t('crop_recommendation.cultivation_params')}</h2>
                            <p className="text-[#382920]/60 dark:text-[#A1B9CD] text-sm">{t('crop_recommendation.fill_details')}</p>
                        </div>
                    </div>

                    <div className="space-y-10">
                        {/* Image Upload Section */}
                        <div className="relative group overflow-hidden rounded-3xl border-2 border-dashed border-[#A1B9CD]/40 hover:border-[#D38B28] transition-colors bg-[#A1B9CD]/5 p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                            <div className="flex-1 space-y-2 relative z-10">
                                <h4 className="font-bold text-lg text-[#382920] dark:text-[#F3F6F1] flex items-center justify-center md:justify-start gap-3">
                                    {t('crop_recommendation.scan_card')}
                                    <span className="text-[10px] font-black tracking-widest bg-[#D38B28] text-white px-2 py-0.5 rounded uppercase">AI</span>
                                </h4>
                                <p className="text-sm text-[#382920]/70 dark:text-[#A1B9CD]">{t('crop_recommendation.scan_hint')}</p>
                            </div>
                            <div className="relative z-10">
                                <label className="btn-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[#D38B28]/40">
                                    {analyzingImage ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
                                    <span>{analyzingImage ? t('crop_recommendation.scanning') : t('crop_recommendation.upload_report')}</span>
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={analyzingImage} />
                                </label>
                            </div>
                        </div>

                        {/* Budget Slider */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <label className="text-sm font-bold text-[#382920]/80 dark:text-[#A1B9CD] uppercase tracking-wide">{t('crop_recommendation.investment_budget')}</label>
                                <span className="text-3xl font-display font-bold text-[#D38B28]">₹{budget.toLocaleString()}</span>
                            </div>
                            <input
                                type="range" min="10000" max="500000" step="5000"
                                value={budget} onChange={(e) => setBudget(Number(e.target.value))}
                                className="w-full h-3 bg-[#A1B9CD]/20 rounded-full appearance-none cursor-pointer accent-[#D38B28]"
                            />
                            <div className="flex justify-between text-xs font-mono text-[#A1B9CD]"><span>₹10k</span><span>₹5L</span></div>
                        </div>

                        {/* Soil Data Form */}
                        <div>
                            <label className="block text-sm font-bold text-[#382920]/80 dark:text-[#A1B9CD] mb-4 uppercase tracking-wide">{t('crop_recommendation.soil_composition')}</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[{ l: t('crop_recommendation.nitrogen'), k: 'n', ph: '140' }, { l: t('crop_recommendation.phosphorus'), k: 'p', ph: '60' }, { l: t('crop_recommendation.potassium'), k: 'k', ph: '50' }, { l: t('crop_recommendation.ph_level'), k: 'ph', ph: '6.5' }].map((f) => (
                                    <div key={f.k} className="relative">
                                        <label className="block text-[10px] font-bold text-[#A1B9CD] mb-1 uppercase tracking-wider">{f.l}</label>
                                        <input
                                            type="text" placeholder={f.ph}
                                            value={soilData[f.k]} onChange={(e) => setSoilData({ ...soilData, [f.k]: e.target.value })}
                                            className="w-full p-4 rounded-xl input-glass bg-white/50 dark:bg-black/20 text-[#382920] dark:text-white font-bold text-center border border-[#A1B9CD]/30 focus:border-[#D38B28] focus:ring-[#D38B28]"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Analysis Button */}
                        <button onClick={handleAnalyze} className="btn-primary w-full py-5 rounded-2xl font-display font-bold text-xl shadow-xl shadow-[#D38B28]/20 flex justify-center items-center gap-3 group mt-8">
                            {t('crop_recommendation.analyze_btn')} <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 2: LOADING */}
            {step === 2 && (
                <div className="flex flex-col items-center justify-center py-32 animate-fade-in glass-panel rounded-[3rem]">
                    <div className="relative w-32 h-32 mb-8">
                        <div className="absolute inset-0 border-4 border-[#A1B9CD]/20 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-[#D38B28] rounded-full border-t-transparent animate-spin"></div>
                        <Sprout className="absolute inset-0 m-auto text-[#D38B28] w-12 h-12 animate-pulse" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-[#382920] dark:text-white mb-3">{t('crop_recommendation.thinking')}</h3>
                    <p className="text-[#A1B9CD] text-lg">{t('crop_recommendation.analyzing_msg')}</p>
                </div>
            )}

            {/* STEP 3: RESULTS */}
            {step === 3 && recommendations && (
                <div className="animate-fade-in space-y-8">
                    {/* Market Insight */}
                    <div className="glass-panel p-8 rounded-3xl border-l-8 border-l-[#D38B28] flex gap-6 items-start">
                        <div className="p-3 bg-[#D38B28]/10 rounded-full shrink-0"><TrendingUp size={32} className="text-[#D38B28]" /></div>
                        <div>
                            <h3 className="text-xl font-bold text-[#382920] dark:text-[#F3F6F1] mb-2">{t('crop_recommendation.market_intelligence')}</h3>
                            <p className="text-[#382920]/80 dark:text-[#A1B9CD] leading-relaxed text-lg">{marketInsight}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8">
                        {recommendations.map((rec, idx) => (
                            <div key={idx} className="glass-panel p-0 rounded-[2.5rem] overflow-hidden hover:border-[#D38B28]/50 transition-colors duration-300">
                                <div className="bg-gradient-to-r from-[#D38B28] to-[#B57522] p-6 text-white flex justify-between items-center">
                                    <h3 className="text-3xl font-display font-bold flex items-center gap-3">
                                        {rec.crop_name}
                                        <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono tracking-wider">{rec.confidence_score}% {t('crop_recommendation.match')}</span>
                                    </h3>
                                    <div className="text-right">
                                        <p className="text-white/60 text-xs font-bold uppercase tracking-wider">{t('crop_recommendation.exp_profit')}</p>
                                        <p className="text-2xl font-bold">₹{rec.economics.profit_potential}</p>
                                    </div>
                                </div>

                                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="space-y-4">
                                        <div className="font-bold text-[#A1B9CD] uppercase text-xs tracking-widest flex items-center gap-2"><Calendar size={14} /> {t('crop_recommendation.timeline')}</div>
                                        <div className="bg-[#382920]/5 dark:bg-white/5 p-4 rounded-2xl space-y-2">
                                            <div className="flex justify-between"><span className="opacity-60">{t('crop_recommendation.sow')}</span><span className="font-bold">{rec.timeline.sowing_month}</span></div>
                                            <div className="flex justify-between"><span className="opacity-60">{t('crop_recommendation.harvest')}</span><span className="font-bold">{rec.timeline.harvest_month}</span></div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="font-bold text-[#A1B9CD] uppercase text-xs tracking-widest flex items-center gap-2"><IndianRupee size={14} /> {t('crop_recommendation.economics')}</div>
                                        <div className="bg-[#382920]/5 dark:bg-white/5 p-4 rounded-2xl space-y-2">
                                            <div className="flex justify-between"><span className="opacity-60">{t('crop_recommendation.cost')}</span><span className="font-bold">₹{rec.economics.estimated_cost_per_acre}</span></div>
                                            <div className="flex justify-between"><span className="opacity-60">{t('crop_recommendation.price')}</span><span className="font-bold text-[#D38B28]">₹{rec.economics.market_price_forecast}</span></div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="font-bold text-[#A1B9CD] uppercase text-xs tracking-widest flex items-center gap-2"><Sprout size={14} /> {t('crop_recommendation.strategy')}</div>
                                        <div className="space-y-3">
                                            {rec.cultivation_steps.slice(0, 2).map((s, i) => (
                                                <div key={i} className="pl-3 border-l-2 border-[#D38B28]">
                                                    <p className="font-bold text-[#382920] dark:text-[#F3F6F1]">{s.stage}</p>
                                                    <p className="text-[#A1B9CD] text-xs">{s.advice}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center gap-4 print:hidden">
                        <button onClick={() => window.print()} className="px-8 py-3 bg-[#D38B28] text-white rounded-full font-bold hover:bg-[#B57522] transition flex items-center gap-2">
                            <Printer size={20} /> {t('crop_recommendation.download_report') || "Download Report"}
                        </button>
                        <button onClick={() => { setStep(1); setRecommendations(null); }} className="px-8 py-3 bg-[#A1B9CD]/20 text-[#382920] dark:text-[#A1B9CD] rounded-full font-bold hover:bg-[#A1B9CD]/30 transition">
                            {t('crop_recommendation.start_over')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CropRecommendation;
