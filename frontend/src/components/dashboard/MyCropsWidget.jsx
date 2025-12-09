import React from 'react';
import { Leaf, MoreHorizontal, Droplet, Sprout } from 'lucide-react';

const MyCropsWidget = () => {
    const crops = [
        { id: 1, name: 'Wheat', stage: 'Vegetative', health: 92, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=100' },
        { id: 2, name: 'Cotton', stage: 'Flowering', health: 85, image: 'https://images.unsplash.com/photo-1595126730962-0e318d1e2e6c?auto=format&fit=crop&q=80&w=100' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crops.map((crop) => (
                <div key={crop.id} className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-3xl border border-white/20 hover:border-emerald-400/50 transition-all hover:shadow-lg group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-colors"></div>

                    <div className="flex gap-4 items-center">
                        <img
                            src={crop.image}
                            alt={crop.name}
                            className="w-16 h-16 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-slate-800 dark:text-white text-lg">{crop.name}</h4>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${crop.health > 90 ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                    {crop.health}% Health
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 mb-3">{crop.stage} Stage</p>

                            {/* Progress Bar */}
                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                        <button className="flex-1 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider hover:bg-emerald-500 hover:text-white transition-colors">
                            Update
                        </button>
                        <button className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                    </div>
                </div>
            ))}

            {/* Add New Crop Button */}
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl flex flex-col items-center justify-center p-6 text-slate-400 hover:border-emerald-500 hover:text-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 transition-all cursor-pointer min-h-[160px]">
                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900 transition-colors">
                    <Sprout size={24} />
                </div>
                <span className="font-bold text-sm">Add New Crop</span>
            </div>
        </div>
    );
};

export default MyCropsWidget;
