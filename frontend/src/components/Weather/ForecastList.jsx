import React from 'react';
import { Cloud, CloudRain, Sun, CloudSun, Calendar } from 'lucide-react';

const ForecastList = ({ items }) => {
    const forecast = items || [];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <div className="flex items-center gap-2 mb-6">
                <Calendar size={20} className="text-gray-400" />
                <h3 className="font-bold text-gray-800 dark:text-gray-100">5-Day Forecast</h3>
            </div>

            <div className="space-y-1">
                {forecast.map((item, idx) => (
                    <div key={idx} className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-default">
                        <span className="w-16 font-medium text-gray-500 dark:text-gray-400">{item.day}</span>

                        <div className="flex items-center gap-3 flex-1 justify-center">
                            <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <span className="text-xs text-gray-400 w-16 hidden sm:block">{item.status}</span>
                        </div>

                        <span className="w-16 text-right font-bold text-gray-800 dark:text-white text-lg">{item.temp}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastList;
