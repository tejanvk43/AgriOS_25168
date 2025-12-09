import React, { useState, useRef } from 'react';
import { Upload, Camera, X, Check, AlertTriangle, Leaf, FlaskConical, Droplet, Loader2, Sparkles, ScanLine } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import aiService from '../../services/aiService';

const PestDoctor = () => {
    const { t, i18n } = useTranslation();
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleDiagnose = async () => {
        if (!image) return;
        setLoading(true);
        try {
            const data = await aiService.diagnosePest(image, i18n.language);
            if (data) setResult(data);
            else alert('Diagnosis failed. Try again.');
        } catch (error) { console.error('Error:', error); alert('Error connecting to AI Doctor.'); }
        finally { setLoading(false); }
    };

    const clearImage = () => {
        setImage(null); setPreview(null); setResult(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="max-w-6xl mx-auto pb-24 px-4 pt-6">
            <header className="text-center space-y-4 mb-12">
                <div className="inline-flex p-4 rounded-3xl bg-[#D38B28]/10 mb-4 ring-1 ring-[#D38B28]/30">
                    <FlaskConical className="text-[#D38B28] w-8 h-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-[#382920] dark:text-[#F3F6F1]">
                    {t('pest_doctor.title_ai')} <span className="text-[#D38B28]">&</span> {t('pest_doctor.title_disease')}
                </h1>
                <p className="text-[#A1B9CD] max-w-2xl mx-auto text-lg leading-relaxed">
                    {t('pest_doctor.subtitle')}
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Upload Section */}
                <div className="glass-panel p-8 rounded-[2.5rem] h-full min-h-[550px] flex flex-col relative overflow-hidden group/panel">
                    {/* Background Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D38B28]/5 rounded-full blur-3xl pointer-events-none group-hover/panel:bg-[#D38B28]/10 transition-colors duration-700"></div>

                    {!preview ? (
                        <div
                            onClick={() => fileInputRef.current.click()}
                            className="relative z-10 flex-1 border-3 border-dashed border-[#A1B9CD]/30 hover:border-[#D38B28] rounded-3xl flex flex-col items-center justify-center cursor-pointer bg-[#382920]/5 dark:bg-black/10 hover:bg-[#D38B28]/5 transition-all duration-300 group/upload"
                        >
                            <div className="w-24 h-24 bg-[#FBF7F0] dark:bg-white/5 rounded-full flex items-center justify-center mb-6 shadow-xl group-hover/upload:scale-110 transition-transform duration-300">
                                <Camera size={40} className="text-[#D38B28]" />
                            </div>
                            <p className="font-bold text-[#382920] dark:text-[#F3F6F1] text-xl">{t('pest_doctor.click_upload')}</p>
                            <p className="text-[#A1B9CD] mt-2 font-mono text-sm">{t('pest_doctor.upload_hint')}</p>
                            <div className="absolute top-6 right-6 opacity-0 group-hover/upload:opacity-100 transition-opacity text-[#D38B28]"><Upload size={24} /></div>
                        </div>
                    ) : (
                        <div className="relative z-10 flex-1 rounded-3xl overflow-hidden bg-black shadow-2xl group/image">
                            <img src={preview} alt="Crop Upload" className="w-full h-full object-contain" />

                            {/* Scanning Animation Overlay */}
                            {loading && (
                                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                    <div className="relative">
                                        <ScanLine size={64} className="text-[#D38B28] animate-bounce" />
                                        <div className="absolute top-0 w-full h-1 bg-[#D38B28] shadow-[0_0_20px_#D38B28] animate-scan"></div>
                                    </div>
                                    <p className="mt-4 font-bold tracking-widest uppercase text-[#D38B28]">{t('pest_doctor.analyzing')}</p>
                                </div>
                            )}

                            <div className="absolute top-4 right-4 opacity-0 group-hover/image:opacity-100 transition-opacity">
                                <button
                                    onClick={clearImage}
                                    className="p-3 bg-red-500/80 text-white rounded-full hover:bg-red-600 backdrop-blur-md shadow-lg"
                                    disabled={loading}
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageSelect} className="hidden" />

                    <button
                        onClick={handleDiagnose}
                        disabled={!image || loading}
                        className={`w-full mt-8 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl
                            ${!image || loading
                                ? 'bg-[#A1B9CD]/20 text-[#A1B9CD] cursor-not-allowed'
                                : 'btn-primary'
                            }`}
                    >
                        {loading ? t('pest_doctor.processing') : <><Sparkles size={20} /> {t('pest_doctor.diagnose_now')}</>}
                    </button>
                </div>

                {/* Results Section */}
                <div className="space-y-6">
                    {result ? (
                        <div className="animate-fade-in space-y-6">
                            {/* Diagnosis Card */}
                            <div className={`p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden ${result.diagnosis === 'Healthy'
                                ? 'bg-gradient-to-br from-green-600 to-emerald-800'
                                : 'bg-gradient-to-br from-[#D38B28] to-[#B57522]'
                                }`}>
                                <div className="absolute top-0 right-0 p-8 opacity-20"><Leaf size={100} /></div>
                                <div className="relative z-10">
                                    <p className="text-white/60 font-bold uppercase tracking-wider text-sm mb-2">{t('pest_doctor.diagnosis_result')}</p>
                                    <h2 className="text-4xl font-display font-black mb-4">{result.diagnosis}</h2>
                                    <div className="flex items-center gap-4">
                                        <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold border border-white/20 flex items-center gap-2">
                                            <Leaf size={14} /> {result.crop}
                                        </span>
                                        <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold border border-white/20">
                                            {result.confidence}% {t('pest_doctor.match')}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-panel p-8 rounded-[2.5rem] space-y-8">
                                {/* Symptoms */}
                                {result.symptoms?.length > 0 && (
                                    <div>
                                        <h3 className="font-bold text-[#A1B9CD] uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                                            <AlertTriangle size={14} /> {t('pest_doctor.symptoms')}
                                        </h3>
                                        <ul className="grid gap-3">
                                            {result.symptoms.map((s, i) => (
                                                <li key={i} className="flex items-start gap-3 text-[#382920] dark:text-[#F3F6F1] font-medium leading-relaxed bg-[#382920]/5 dark:bg-white/5 p-3 rounded-xl">
                                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D38B28] shrink-0" />
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Remedies */}
                                {result.diagnosis !== 'Healthy' && (
                                    <div className="grid gap-4">
                                        <div className="p-6 rounded-3xl bg-green-500/10 border border-green-500/20">
                                            <h3 className="font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2 text-lg">
                                                <Leaf size={20} /> {t('pest_doctor.organic')}
                                            </h3>
                                            <p className="text-[#382920]/80 dark:text-[#A1B9CD] leading-relaxed">
                                                {result.organic_remedy || t('pest_doctor.no_remedy')}
                                            </p>
                                        </div>

                                        <div className="p-6 rounded-3xl bg-blue-500/10 border border-blue-500/20">
                                            <h3 className="font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2 text-lg">
                                                <Droplet size={20} /> {t('pest_doctor.chemical')}
                                            </h3>
                                            <p className="text-[#382920]/80 dark:text-[#A1B9CD] leading-relaxed">
                                                {result.chemical_remedy || t('pest_doctor.no_remedy')}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {result.diagnosis === 'Healthy' && (
                                    <div className="text-center py-8">
                                        <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Check size={40} />
                                        </div>
                                        <p className="font-bold text-xl text-[#382920] dark:text-[#F3F6F1]">{t('pest_doctor.healthy_msg')} 🌿</p>
                                        <p className="text-[#A1B9CD]">{t('pest_doctor.keep_up')}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[550px] glass-panel p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center opacity-70">
                            <div className="w-24 h-24 bg-[#382920]/5 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
                                <Sparkles size={40} className="text-[#A1B9CD]" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#382920] dark:text-[#F3F6F1] mb-2">{t('pest_doctor.ready_title')}</h3>
                            <p className="text-[#A1B9CD] max-w-xs leading-relaxed">
                                {t('pest_doctor.ready_desc')}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PestDoctor;
