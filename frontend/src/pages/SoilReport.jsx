import React, { useState } from 'react';
import { Upload, FileText, Check, Sparkles } from 'lucide-react';

const SoilReport = () => {
    const [file, setFile] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = () => {
        if (!file) return;
        setAnalyzing(true);
        setTimeout(() => {
            setAnalyzing(false);
            setResult({
                ph: '6.5 (Neutral)',
                nitrogen: 'Low',
                phosphorus: 'Medium',
                potassium: 'High',
                recommendation: 'Add Urea to increase Nitrogen levels. Soil is good for Wheat and Rice.'
            });
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto pb-24 pt-8">
            <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-8 text-center">Soil Report <span className="text-[#D38B28]">Analyzer</span></h2>

            {!result ? (
                <div className="glass-panel p-10 rounded-3xl text-center border-2 border-dashed border-[#A1B9CD]/40 hover:border-[#D38B28] transition-colors group">
                    <div className="w-24 h-24 bg-[#D38B28]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#D38B28] group-hover:scale-110 transition-transform duration-500">
                        <Upload size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-[#382920] dark:text-[#F3F6F1]">Upload Soil Health Card</h3>
                    <p className="text-[#A1B9CD] mb-8 max-w-sm mx-auto">Take a clear photo of your official soil report. Our AI will digitize it instantly.</p>

                    <input type="file" accept="image/*" className="hidden" id="soil-upload" onChange={handleFileChange} />
                    <label
                        htmlFor="soil-upload"
                        className="inline-block px-8 py-3 bg-[#382920]/5 dark:bg-white/10 text-[#382920] dark:text-[#F3F6F1] rounded-xl cursor-pointer hover:bg-[#382920]/10 dark:hover:bg-white/20 transition font-bold mb-6 border border-[#A1B9CD]/20"
                    >
                        {file ? file.name : 'Choose Image'}
                    </label>

                    {file && (
                        <button
                            onClick={handleUpload}
                            disabled={analyzing}
                            className="block w-full py-4 btn-primary rounded-xl font-bold text-lg shadow-xl shadow-[#D38B28]/20 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100"
                        >
                            {analyzing ? 'Analyzing Report...' : 'Analyze Now'}
                        </button>
                    )}
                </div>
            ) : (
                <div className="glass-panel p-8 rounded-3xl animate-fade-in">
                    <div className="flex items-center gap-4 mb-8 border-b border-[#A1B9CD]/20 pb-6">
                        <div className="bg-[#D38B28]/10 text-[#D38B28] p-3 rounded-2xl">
                            <FileText size={32} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[#382920] dark:text-[#F3F6F1]">Analysis Result</h3>
                            <p className="text-[#A1B9CD] text-sm">Digitized from your report</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {[
                            { label: 'pH Level', value: result.ph, color: 'text-[#382920] dark:text-white', bg: 'bg-[#A1B9CD]/10' },
                            { label: 'Nitrogen', value: result.nitrogen, color: 'text-red-500', bg: 'bg-red-500/10' },
                            { label: 'Phosphorus', value: result.phosphorus, color: 'text-yellow-600', bg: 'bg-yellow-500/10' },
                            { label: 'Potassium', value: result.potassium, color: 'text-green-600', bg: 'bg-green-500/10' },
                        ].map((item, i) => (
                            <div key={i} className={`p-4 ${item.bg} rounded-2xl`}>
                                <p className="text-xs text-[#A1B9CD] font-bold uppercase tracking-wider mb-1">{item.label}</p>
                                <p className={`font-display font-bold text-lg ${item.color}`}>{item.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-br from-[#382920] to-[#5D4037] p-6 rounded-2xl border border-white/10 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={64} /></div>
                        <h4 className="font-bold mb-3 flex items-center gap-2 text-[#D38B28]">
                            <Check size={20} /> AI Recommendation
                        </h4>
                        <p className="text-white/90 leading-relaxed font-medium">
                            {result.recommendation}
                        </p>
                    </div>

                    <button
                        onClick={() => { setResult(null); setFile(null); }}
                        className="mt-8 w-full py-4 text-[#382920]/60 dark:text-[#A1B9CD] font-bold hover:text-[#382920] hover:bg-[#382920]/5 rounded-xl transition"
                    >
                        Analyze Another Report
                    </button>
                </div>
            )}
        </div>
    );
};

export default SoilReport;
