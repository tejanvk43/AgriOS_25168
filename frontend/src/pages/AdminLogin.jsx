import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Building2, Landmark, Lock, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
    const [role, setRole] = useState('SUPER_ADMIN');
    const [mobileNumber, setMobileNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const roles = [
        { id: 'SUPER_ADMIN', label: 'Super Admin', icon: Shield, color: 'text-blue-400', bg: 'bg-blue-500/20 border-blue-500/30' },
        { id: 'GODOWN_MANAGER', label: 'Godown Manager', icon: Building2, color: 'text-orange-400', bg: 'bg-orange-500/20 border-orange-500/30' },
        { id: 'GOV_BODY_OFFICER', label: 'Govt. Officer', icon: Landmark, color: 'text-purple-400', bg: 'bg-purple-500/20 border-purple-500/30' }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await login(mobileNumber, password);
        if (result.success) {
            const user = JSON.parse(localStorage.getItem('user'));
            if (user.role !== role) {
                if (role === 'SUPER_ADMIN' && user.role !== 'SUPER_ADMIN') { setError("Access Denied: Super Admin only."); setLoading(false); return; }
                if (['FARMER', 'FARMER_READONLY_VIEW'].includes(user.role)) { setError("Access Denied: Farmers use main login."); setLoading(false); return; }
            }
            switch (user.role) {
                case 'SUPER_ADMIN': navigate('/admin/dashboard'); break;
                case 'GODOWN_MANAGER': navigate('/godown/dashboard'); break;
                case 'GOV_BODY_OFFICER': navigate('/gov/dashboard'); break;
                default: navigate('/');
            }
        } else { setError(result.message); }
        setLoading(false);
    };

    const activeRole = roles.find(r => r.id === role);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#1A1A1A] p-4 relative overflow-hidden">
            {/* Dark Hex Background */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"></div>

            <div className="max-w-md w-full glass-panel p-0 rounded-3xl overflow-hidden relative z-10 border border-white/10 shadow-2xl">

                {/* Header */}
                <div className="bg-black/40 p-10 text-center border-b border-white/5">
                    <div className={`mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10 shadow-inner ${activeRole.bg}`}>
                        <activeRole.icon size={40} className={activeRole.color} />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white mb-2">Governance Portal</h2>
                    <p className="text-white/40 text-sm tracking-widest uppercase font-bold">Restricted Access</p>
                </div>

                {/* Role Tabs */}
                <div className="flex bg-black/20 p-1">
                    {roles.map((r) => (
                        <button
                            key={r.id}
                            onClick={() => setRole(r.id)}
                            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-all rounded-xl ${role === r.id
                                ? 'bg-white/10 text-white shadow-md'
                                : 'text-white/40 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Role Indicator */}
                    <div className={`flex items-center gap-3 p-4 rounded-xl border ${activeRole.bg}`}>
                        <activeRole.icon size={20} className={activeRole.color} />
                        <span className={`text-xs font-bold uppercase tracking-wide ${activeRole.color}`}>Authenticating as {activeRole.label}</span>
                    </div>

                    {error && (
                        <div className="p-4 text-sm text-red-400 bg-red-400/10 rounded-xl border border-red-400/20 flex gap-2 items-center">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> {error}
                        </div>
                    )}

                    <div className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#A1B9CD] uppercase tracking-wider ml-1">Official Mobile ID</label>
                            <input
                                type="text" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)}
                                className="w-full px-5 py-4 rounded-xl bg-black/30 border border-white/10 text-white focus:border-white/30 focus:bg-black/50 transition-all font-mono"
                                placeholder="ID-9876543210"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#A1B9CD] uppercase tracking-wider ml-1">Secure Password</label>
                            <input
                                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-5 py-4 rounded-xl bg-black/30 border border-white/10 text-white focus:border-white/30 focus:bg-black/50 transition-all"
                                placeholder="••••••••••••"
                            />
                        </div>

                        <button
                            type="submit" disabled={loading}
                            className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all shadow-lg hover:shadow-white/10 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <>Access Dashboard <ArrowRight size={20} /></>}
                        </button>
                    </div>

                    <div className="text-center pt-4">
                        <span onClick={() => navigate('/login')} className="text-white/40 hover:text-white text-xs cursor-pointer transition-colors border-b border-white/10 hover:border-white pb-0.5">Return to Citizen Login</span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
