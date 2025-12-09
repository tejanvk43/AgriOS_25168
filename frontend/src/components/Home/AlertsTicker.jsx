import React, { useState, useEffect } from 'react';
import { Bell, ChevronRight, X } from 'lucide-react';

const AlertsTicker = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [currentAlertIndex, setCurrentAlertIndex] = useState(0);

    const alerts = [
        { id: 1, type: 'weather', message: 'Heavy rain predicted tomorrow. Pause irrigation.' },
        { id: 2, type: 'scheme', message: 'PM Kisan installment due. Check status.' },
        { id: 3, type: 'market', message: 'Wheat prices up by 5% in local mandi.' }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentAlertIndex((prev) => (prev + 1) % alerts.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [alerts.length]);

    if (!isVisible) return null;

    return (
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 rounded-xl p-3 mb-6 relative overflow-hidden">
            <div className="flex items-center gap-3">
                <div className="bg-orange-100 dark:bg-orange-800 p-2 rounded-full shrink-0 animate-pulse">
                    <Bell size={18} className="text-orange-600 dark:text-orange-400" />
                </div>

                <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-medium text-orange-800 dark:text-orange-200 truncate transition-all duration-500 ease-in-out">
                        {alerts[currentAlertIndex].message}
                    </p>
                </div>

                <div className="flex gap-2">
                    <button className="text-orange-400 hover:text-orange-600">
                        <ChevronRight size={18} />
                    </button>
                    {/* <button onClick={() => setIsVisible(false)} className="text-orange-400 hover:text-orange-600">
                        <X size={18} />
                    </button> */}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-orange-200 dark:bg-orange-800 w-full">
                <div
                    key={currentAlertIndex}
                    className="h-full bg-orange-500 animate-progress origin-left"
                    style={{ animationDuration: '5000ms' }}
                />
            </div>
        </div>
    );
};

export default AlertsTicker;
