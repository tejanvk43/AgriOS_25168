import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Trash2, Sprout } from 'lucide-react';

const SelectField = () => {
    const [lands, setLands] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLands = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) { setLoading(false); return; }
                const response = await fetch('/api/land', { headers: { Authorization: `Bearer ${token}` } });
                if (response.ok) setLands(await response.json());
            } catch (error) { console.error('Error fetching lands:', error); }
            finally { setLoading(false); }
        };
        fetchLands();
    }, []);

    const handleDelete = async (e, landId) => {
        e.stopPropagation();
        if (!window.confirm("Are you sure?")) return;
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/land/${landId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
            if (res.ok) setLands(lands.filter(land => land.id !== landId));
        } catch (error) { console.error("Error deleting field:", error); }
    };

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-[#FBF7F0] dark:bg-[#1A1A1A]">
                <div className="w-16 h-16 border-4 border-[#D38B28]/30 border-t-[#D38B28] rounded-full animate-spin"></div>
                <p className="mt-4 text-[#A1B9CD] font-bold tracking-widest uppercase text-xs">Loading Farms...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FBF7F0] dark:bg-[#1A1A1A] p-6 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Decorator */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-6xl">
                <div className="text-center mb-12">
                    <div className="w-20 h-20 bg-[#D38B28]/10 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3 hover:rotate-6 transition-transform">
                        <Sprout size={40} className="text-[#D38B28]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-2">Select Your Field</h1>
                    <p className="text-[#A1B9CD]">Choose a farm to manage or add a new one</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {lands.map((land) => (
                        <div
                            key={land.id}
                            onClick={() => navigate(`/dashboard/${land.id}`)}
                            className="glass-panel p-8 rounded-[2rem] hover:border-[#D38B28] transition-all cursor-pointer group hover:-translate-y-2"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="w-14 h-14 bg-[#D38B28]/10 rounded-2xl flex items-center justify-center text-[#D38B28] shadow-inner">
                                    <MapPin size={28} />
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-xs font-bold text-[#382920]/60 dark:text-[#A1B9CD] bg-[#382920]/5 dark:bg-white/5 px-3 py-1.5 rounded-full uppercase tracking-wider border border-[#A1B9CD]/10">
                                        {land.totalAcres} Acres
                                    </span>
                                    <button
                                        onClick={(e) => handleDelete(e, land.id)}
                                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-2xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] mb-1">
                                {land.village}, {land.mandal}
                            </h3>
                            <p className="text-[#A1B9CD] font-medium text-sm mb-8">
                                {land.district}, {land.state}
                            </p>

                            <div className="flex items-center text-[#D38B28] font-bold text-sm tracking-wide group/link">
                                OPEN DASHBOARD <ArrowRight size={18} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}

                    {/* Add New Field Card */}
                    <div
                        onClick={() => navigate('/profile')}
                        className="border-2 border-dashed border-[#A1B9CD]/40 hover:border-[#D38B28] rounded-[2rem] p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-[#D38B28]/5 transition-all min-h-[250px] group"
                    >
                        <div className="w-20 h-20 bg-[#382920]/5 dark:bg-white/5 rounded-full flex items-center justify-center text-[#A1B9CD] group-hover:text-[#D38B28] group-hover:scale-110 transition-all mb-4">
                            <span className="text-4xl font-light">+</span>
                        </div>
                        <span className="font-bold text-[#382920]/60 dark:text-[#A1B9CD] group-hover:text-[#D38B28] transition-colors">Add Another Field</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SelectField;
