import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { User, MapPin, Globe, Save, Edit2, Shield } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const { t, i18n } = useTranslation();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        mobileNumber: user?.mobileNumber || '',
    });
    const [landRecords, setLandRecords] = useState([]);
    const totalAcres = landRecords.reduce((sum, record) => sum + (parseFloat(record.totalAcres) || 0), 0);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('userToken');
                if (!token) return;
                const response = await fetch('/api/users/profile', { headers: { 'Authorization': `Bearer ${token}` } });
                if (response.ok) {
                    const data = await response.json();
                    if (data.user?.landRecords) setLandRecords(data.user.landRecords);
                }
            } catch (err) { console.error('Error fetching profile:', err); }
        };
        if (user) fetchProfile();
    }, [user]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSave = () => { setIsEditing(false); alert('Profile updated successfully!'); };
    const changeLanguage = (lang) => i18n.changeLanguage(lang);

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-24 pt-8">
            <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-6">{t('profile')}</h2>

            {/* Profile Card */}
            <div className="glass-panel p-10 rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#D38B28]/10 blur-[80px] rounded-full pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 relative z-10">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#382920] to-[#5D4037] rounded-full flex items-center justify-center text-[#D38B28] text-5xl font-display font-bold shadow-2xl border-4 border-white/10">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="text-center md:text-left flex-1">
                        <h3 className="text-3xl font-bold text-[#382920] dark:text-[#F3F6F1]">{user?.name}</h3>
                        <p className="text-[#A1B9CD] text-lg mt-1 font-mono">{user?.email}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                            <span className="px-3 py-1 rounded-full bg-[#D38B28]/10 text-[#D38B28] text-xs font-bold border border-[#D38B28]/20 flex items-center gap-1">
                                <Shield size={12} /> Verified Farmer
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-[#382920] text-white rounded-xl hover:bg-[#5D4037] transition font-bold shadow-lg"
                    >
                        {isEditing ? <Save size={18} /> : <Edit2 size={18} />}
                        <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    <div>
                        <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-2">Full Name</label>
                        <input
                            type="text" name="name" disabled={!isEditing} value={formData.name} onChange={handleChange}
                            className="w-full px-5 py-3 rounded-2xl input-glass bg-[#382920]/5 dark:bg-black/20 text-[#382920] dark:text-white font-bold border-transparent focus:border-[#D38B28] disabled:opacity-70 disabled:cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-2">Mobile</label>
                        <input
                            type="text" name="mobileNumber" disabled={!isEditing} value={formData.mobileNumber} onChange={handleChange}
                            className="w-full px-5 py-3 rounded-2xl input-glass bg-[#382920]/5 dark:bg-black/20 text-[#382920] dark:text-white font-bold border-transparent focus:border-[#D38B28] disabled:opacity-70 disabled:cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-2">Total Land (Acres)</label>
                        <div className="w-full px-5 py-3 rounded-2xl bg-[#D38B28]/10 border border-[#D38B28]/20 text-[#D38B28] font-black text-lg">
                            {totalAcres.toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Language */}
                <div className="glass-panel p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl"><Globe size={24} /></div>
                        <h3 className="text-xl font-bold text-[#382920] dark:text-[#F3F6F1]">Language Settings</h3>
                    </div>
                    <select
                        value={i18n.language}
                        onChange={(e) => changeLanguage(e.target.value)}
                        className="w-full px-5 py-4 rounded-2xl border border-[#A1B9CD]/30 bg-white/50 dark:bg-black/20 text-[#382920] dark:text-white font-bold focus:ring-[#D38B28] cursor-pointer appearance-none"
                    >
                        {['en', 'hi', 'te', 'bn', 'ta', 'mr', 'gu', 'kn', 'pa', 'or', 'ml'].map((lang) => (
                            <option key={lang} value={lang}>{lang.toUpperCase()}</option>
                        ))}
                    </select>
                </div>

                {/* Land Records */}
                <div className="glass-panel p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-red-500/10 text-red-500 rounded-2xl"><MapPin size={24} /></div>
                        <h3 className="text-xl font-bold text-[#382920] dark:text-[#F3F6F1]">Land Records</h3>
                    </div>

                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {landRecords.length > 0 ? (
                            landRecords.map((record, index) => (
                                <div key={index} className="p-5 bg-[#382920]/5 dark:bg-white/5 rounded-2xl border border-[#A1B9CD]/10 hover:border-[#D38B28]/30 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-[#382920] dark:text-white">Survey No: {record.surveyNumber}</h4>
                                        <span className="px-2 py-1 bg-[#D38B28] text-white text-xs font-bold rounded-md">{record.totalAcres} Ac</span>
                                    </div>
                                    <div className="text-sm text-[#382920]/70 dark:text-[#A1B9CD] space-y-1 font-medium">
                                        <p>{record.village}, {record.mandal}</p>
                                        <p className="opacity-70">{record.district}, {record.state}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-10 opacity-50">
                                <p>No land records linked.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
