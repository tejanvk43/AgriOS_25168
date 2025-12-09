import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LandRecordForm from '../components/LandRecordForm';
import { Check, ClipboardList, User, Lock, Phone, ArrowRight, ArrowLeft, Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo.png';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', mobileNumber: '', password: '', role: 'FARMER' });
    const [landRecords, setLandRecords] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await register(formData.name, formData.mobileNumber, formData.password, formData.role, landRecords);
        setLoading(false);
        if (result.success) navigate('/');
        else setError(result.message);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#F0FDFA] dark:bg-[#0F172A] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-2xl glass-panel relative z-10 overflow-hidden shadow-2xl">
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-200 dark:bg-slate-800">
                    <div
                        className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                        style={{ width: step === 1 ? '50%' : '100%' }}
                    ></div>
                </div>

                <div className="p-8 md:p-12">
                    <div className="text-center mb-10">
                        <div className="mb-8">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                <img src={logo} alt="AgriOS Logo" className="w-12 h-12 rounded-full shadow-md" />
                                <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-white">Agri<span className="text-[#D38B28]">OS</span></h2>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400">{t('register_page.create_account')}</p>
                        </div>
                        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">
                            {step === 1 ? 'Create Your Account' : 'Verify Your Land'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400">
                            {step === 1 ? 'Join the smart farming revolution today.' : 'Add your land details to get personalized insights.'}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold flex items-center justify-center gap-2 animate-shake">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            {error}
                        </div>
                    )}

                    {step === 1 ? (
                        <div className="space-y-6 animate-in slide-in-from-left duration-300">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="input-glass pl-12" placeholder="e.g. Ramesh Kumar" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Mobile Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input type="text" name="mobileNumber" required value={formData.mobileNumber} onChange={handleChange} className="input-glass pl-12" placeholder="9876543210" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input type="password" name="password" required value={formData.password} onChange={handleChange} className="input-glass pl-12" placeholder="••••••••" />
                                </div>
                            </div>

                            <button onClick={() => setStep(2)} className="btn-primary w-full py-4 text-lg mt-4 group">
                                Continue to Land Details <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>

                            <div className="text-center mt-4 text-sm text-slate-500 dark:text-slate-400">
                                Already registered? <span onClick={() => navigate('/login')} className="font-bold text-emerald-500 cursor-pointer hover:underline">Login here</span>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in slide-in-from-right duration-300">
                            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50">
                                <LandRecordForm onLandRecordsChange={setLandRecords} />
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                                >
                                    <ArrowLeft size={20} /> Back
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="btn-primary flex-1 py-4 text-lg"
                                >
                                    {loading ? 'Creating Account...' : 'Complete Registration'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="absolute bottom-6 text-center w-full text-slate-400 text-xs font-mono opacity-50">
                AgriOS Safe & Secure Registration
            </div>
        </div>
    );
};

export default Register;
