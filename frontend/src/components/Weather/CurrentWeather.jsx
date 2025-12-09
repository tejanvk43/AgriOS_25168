import React from 'react';
import { CloudSun, Droplets, Wind, Thermometer, MapPin } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    // Basic fallback to avoid crash if data is null, but ideally parent handles loading
    const weather = data || {
        temp: '--',
        condition: 'Loading...',
        humidity: 0,
        wind: 0,
        rainChance: 0,
        location: '...'
    };

    return (
        <div className="relative overflow-hidden rounded-[2rem] shadow-2xl mb-8 group">
            {/* Dynamic Background Gradient based on weather */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 transition-all duration-500"></div>

            {/* Animated Decorators */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse-ring"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl -ml-10 -mb-10"></div>

            <div className="relative z-10 p-6 text-white">
                {/* Header */}
                <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 shadow-inner">
                        <MapPin size={14} className="text-white" />
                        <span className="text-xs font-semibold tracking-wide">{weather.location}</span>
                    </div>
                    <span className="text-xs font-mono bg-black/20 px-2 py-1 rounded text-white/80">LIVE</span>
                </div>

                {/* Main Stats */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-7xl font-bold tracking-tighter mb-2 scale-110 origin-left transform transition-transform group-hover:scale-105">{weather.temp}°</h1>
                        <p className="text-xl font-medium text-blue-50">{weather.condition}</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <CloudSun size={64} className="text-yellow-300 drop-shadow-lg mb-2 animate-bounce-slow" />
                        <p className="text-sm opacity-80">Feels {weather.temp + 2}°</p>
                    </div>
                </div>

                {/* Grid Details */}
                <div className="grid grid-cols-3 gap-3">
                    {[
                        { icon: <Droplets size={18} />, label: 'Humidity', val: `${weather.humidity}%` },
                        { icon: <Wind size={18} />, label: 'Wind', val: `${weather.wind} km` },
                        { icon: <Thermometer size={18} />, label: 'Rain', val: `${weather.rainChance}%` }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/5 hover:bg-white/20 transition-colors">
                            <div className="mb-2 opacity-80">{item.icon}</div>
                            <p className="text-lg font-bold leading-none mb-1">{item.val}</p>
                            <p className="text-[10px] uppercase tracking-wider opacity-60">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
