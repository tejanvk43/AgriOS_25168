import React, { useState, useEffect } from 'react';
import { CloudRain, Sun, Wind, Droplets, MapPin, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import weatherService from '../../services/weatherService';

const WeatherWidget = () => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                let lat, lon, locationName;

                // 1. Determine Location
                if (user?.landRecords?.length > 0) {
                    // Use User's Registered Field
                    const record = user.landRecords[0];
                    locationName = `${record.village}, ${record.district}`;

                    // Geocode the location name to get coords
                    const coords = await weatherService.getCoordinates(`${record.village}, ${record.mandal}, ${record.district}, ${record.state}`);
                    if (coords.found) {
                        lat = coords.lat;
                        lon = coords.lon;
                    } else {
                        // Fallback if geocoding fails
                        console.warn("Geocoding failed for field, using default/current");
                        locationName = "My Field (Locating...)";
                    }
                }

                // If no user lat/lon yet (guest or geocode fail), use Browser Location
                if (!lat || !lon) {
                    try {
                        const position = await new Promise((resolve, reject) => {
                            navigator.geolocation.getCurrentPosition(resolve, reject);
                        });
                        lat = position.coords.latitude;
                        lon = position.coords.longitude;
                        locationName = user?.landRecords?.length > 0 ? locationName : "Current Location"; // Keep field name if just coords missing
                    } catch (geoError) {
                        console.error("Geolocation denied", geoError);
                        // Fallback to Nagpur (Center of India rough approx)
                        lat = 21.1458;
                        lon = 79.0882;
                        locationName = "Nagpur (Default)";
                    }
                }

                // 2. Fetch Weather Data
                const data = await weatherService.getDetailedWeather(lat, lon);

                // 3. Transform Data for Widget
                setWeather({
                    temp: Math.round(data.current.temp),
                    condition: weatherService.getWeatherCodeDescription(data.current.code),
                    humidity: data.current.humidity,
                    windSpeed: Math.round(data.current.wind_speed_10m),
                    location: locationName,
                    // Get next 3 days forecast
                    forecast: data.hourly.time
                        .filter((time, index) => index % 24 === 12) // Noon each day
                        .slice(0, 3)
                        .map((time, i) => ({
                            day: time.toLocaleDateString('en-US', { weekday: 'short' }),
                            temp: Math.round(data.hourly.temperature_2m[12 + (i * 24)]), // Approx using noon index
                            icon: <Sun size={16} /> // Ideally map code to icon
                        }))
                });

            } catch (err) {
                console.error("Weather widget error:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [user, t]);

    if (loading) return (
        <div className="glass-panel h-64 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-[#D38B28] animate-spin" />
        </div>
    );

    if (error || !weather) return (
        <div className="glass-panel h-64 flex flex-col items-center justify-center text-slate-400">
            <CloudRain size={32} className="mb-2" />
            <p>Weather unavailable</p>
        </div>
    );

    return (
        <div className="glass-panel p-8 relative overflow-hidden group">
            {/* Background Gradient Blob */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl group-hover:bg-blue-400/30 transition-all duration-500"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-1">
                        <MapPin size={14} className="text-[#382920]" />
                        <span className="text-sm font-bold uppercase tracking-wider">{weather.location}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <h2 className="text-5xl font-display font-bold text-slate-800 dark:text-white">{weather.temp}°</h2>
                        <div className="flex flex-col">
                            <span className="text-lg font-medium text-slate-600 dark:text-slate-300">{weather.condition}</span>
                            <span className="text-xs text-slate-400">{t('weather_widget.feels_like', { temp: weather.temp + 2 })}</span>
                        </div>
                    </div>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full shadow-lg shadow-orange-400/30 flex items-center justify-center animate-pulse-glow">
                    <Sun className="text-white w-8 h-8 animate-spin-slow" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-xl flex items-center gap-3 border border-white/20">
                    <Droplets className="text-blue-500" size={20} />
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">{t('weather_widget.humidity')}</p>
                        <p className="font-bold text-slate-700 dark:text-slate-200">{weather.humidity}%</p>
                    </div>
                </div>
                <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-xl flex items-center gap-3 border border-white/20">
                    <Wind className="text-slate-500" size={20} />
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">{t('weather_widget.wind')}</p>
                        <p className="font-bold text-slate-700 dark:text-slate-200">{weather.windSpeed} km/h</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4 relative z-10">
                {weather.forecast.map((day, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <span className="text-xs font-bold text-slate-400 uppercase">{day.day}</span>
                        <div className="text-slate-600 dark:text-slate-300">{day.icon}</div>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{day.temp}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeatherWidget;
