import React, { useState, useEffect } from 'react';
import { Search, MapPin, TrendingUp, Truck, Calculator, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getMarketPrices } from '../services/api';

const Market = () => {
    const { t } = useTranslation();
    const [selectedCrop, setSelectedCrop] = useState('Tomato');
    const [mandiPrices, setMandiPrices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrices = async () => {
            try {
                const data = await getMarketPrices();
                setMandiPrices(data);
            } catch (error) {
                console.error("Failed to fetch market data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPrices();
    }, []);

    return (
        <div className="space-y-8 pb-24">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1]">{t('market')}</h2>
                    <p className="text-[#382920]/60 dark:text-[#A1B9CD] mt-1">Live Mandi Prices & Trends</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#382920] text-[#FBF7F0] rounded-full hover:bg-[#5D4037] transition shadow-lg">
                    <Calculator size={18} />
                    <span className="font-bold">Profit Calc</span>
                </button>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-3.5 text-[#A1B9CD] group-focus-within:text-[#D38B28] transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search crops..."
                        className="w-full pl-12 pr-4 py-3 rounded-2xl input-glass bg-white/40 dark:bg-black/20 focus:ring-[#D38B28] focus:border-[#D38B28] text-[#382920] dark:text-white placeholder-[#A1B9CD]"
                    />
                </div>
                <select
                    className="px-6 py-3 rounded-2xl input-glass bg-white/40 dark:bg-black/20 text-[#382920] dark:text-white font-bold focus:ring-[#D38B28] focus:border-[#D38B28] cursor-pointer"
                    value={selectedCrop}
                    onChange={(e) => setSelectedCrop(e.target.value)}
                >
                    <option>Tomato</option>
                    <option>Onion</option>
                    <option>Potato</option>
                    <option>Rice</option>
                </select>
            </div>

            {/* Map Placeholder - Glass Style */}
            <div className="h-72 rounded-3xl relative overflow-hidden group shadow-inner border border-[#A1B9CD]/20">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/78.9629,20.5937,4,0/800x400?access_token=Pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjazlqaXN6b3IwZnJ4M2ZvMnVpbHhudG5vIn0.example')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#FBF7F0] via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center backdrop-blur-[2px]">
                    <div className="w-20 h-20 bg-[#D38B28]/10 rounded-full flex items-center justify-center animate-pulse-ring">
                        <MapPin size={40} className="text-[#D38B28] drop-shadow-md" />
                    </div>
                    <p className="text-[#382920] font-display font-bold text-xl mt-4">Interactive Map View</p>
                    <p className="text-[#382920]/60 text-sm bg-white/40 px-3 py-1 rounded-full backdrop-blur-sm mt-2">Showing prices in 50km radius</p>
                </div>
            </div>

            {/* Price Table - Glass Panel */}
            <div className="glass-panel overflow-hidden rounded-3xl p-0">
                <div className="p-6 border-b border-[#A1B9CD]/20 bg-[#FBF7F0]/30 dark:bg-black/20 flex justify-between items-center">
                    <h3 className="font-display font-bold text-xl text-[#382920] dark:text-[#F3F6F1]">Real-time Prices <span className="text-sm font-body font-normal opacity-60">(₹/Quintal)</span></h3>
                    <div className="flex gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-12 text-center text-[#A1B9CD] flex flex-col items-center gap-4">
                            <div className="w-8 h-8 border-4 border-[#D38B28]/30 border-t-[#D38B28] rounded-full animate-spin"></div>
                            Loading market data...
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#A1B9CD]/10 text-[#382920]/60 dark:text-[#A1B9CD] text-xs uppercase tracking-wider font-bold">
                                <tr>
                                    <th className="p-5 pl-8">Mandi</th>
                                    <th className="p-5">Distance</th>
                                    <th className="p-5">Price</th>
                                    <th className="p-5">Trend</th>
                                    <th className="p-5 pr-8 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#A1B9CD]/10">
                                {mandiPrices.length > 0 ? mandiPrices.map((item) => (
                                    <tr key={item.id} className="hover:bg-[#D38B28]/5 transition-colors group">
                                        <td className="p-5 pl-8 font-bold text-[#382920] dark:text-[#F3F6F1]">{item.mandi}</td>
                                        <td className="p-5 text-[#382920]/70 dark:text-[#A1B9CD] font-mono text-sm">{item.distance || '12 km'}</td>
                                        <td className="p-5 font-display font-bold text-lg text-[#382920] dark:text-[#F3F6F1]">₹{item.price}</td>
                                        <td className="p-5">
                                            {item.trend === 'up' && <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-bold border border-green-500/20"><ArrowUpRight size={14} /> +2%</span>}
                                            {item.trend === 'down' && <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-600 text-xs font-bold border border-red-500/20"><ArrowDownRight size={14} /> -1%</span>}
                                            {item.trend === 'stable' && <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-500/10 text-gray-500 text-xs font-bold border border-gray-500/20"><Minus size={14} /> Stable</span>}
                                        </td>
                                        <td className="p-5 pr-8 text-right">
                                            <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#D38B28]/10 text-[#D38B28] rounded-xl text-sm font-bold hover:bg-[#D38B28] hover:text-white transition-all transform hover:scale-105 active:scale-95">
                                                <Truck size={16} /> Book
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="p-12 text-center text-[#A1B9CD]">No market data available.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Market;
