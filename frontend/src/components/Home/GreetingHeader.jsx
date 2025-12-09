import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';

const GreetingHeader = ({ userName }) => {
    const { t } = useTranslation();
    const date = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

    return (
        <div className="flex justify-between items-center mb-6 pt-2">
            <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Hello, <span className="text-[#00B34C]">{userName || 'Farmer'}</span>
                </h2>
                <p className="text-xs text-gray-500 font-medium">{date} • Nagpur</p>
            </div>

            <div className="relative">
                <button className="p-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-full shadow-sm">
                    <Bell size={20} className="text-gray-600 dark:text-gray-300" />
                </button>
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></div>
            </div>
        </div>
    );
};

export default GreetingHeader;
