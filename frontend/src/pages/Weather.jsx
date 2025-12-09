import React, { useState, useEffect } from 'react';
import CurrentWeather from '../components/Weather/CurrentWeather';
import ForecastList from '../components/Weather/ForecastList';
import { CloudLightning, MapPin, Loader2, CloudRain } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import weatherService from '../services/weatherService';
import { useTranslation } from 'react-i18next';
import { Sun, Cloud } from 'lucide-react';

const Weather = () => {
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
                    const record = user.landRecords[0];
                    locationName = `${record.village}, ${record.district}`;
                    const coords = await weatherService.getCoordinates(`${record.village}, ${record.mandal}, ${record.district}, ${record.state}`);
                    if (coords.found) {
                        lat = coords.lat;
                        lon = coords.lon;
                    } else {
                        locationName = "My Field (Locating...)";
                    }
                }

                if (!lat || !lon) {
                    try {
                        const position = await new Promise((resolve, reject) => {
                            navigator.geolocation.getCurrentPosition(resolve, reject);
                        });
                        lat = position.coords.latitude;
                        lon = position.coords.longitude;
                        locationName = user?.landRecords?.length > 0 ? locationName : "Current Location";
                    } catch (geoError) {
                        console.error("Geolocation denied", geoError);
                        lat = 21.1458;
                        lon = 79.0882;
                        locationName = "Nagpur (Default)";
                    }
                }

                // 2. Fetch Data
                const data = await weatherService.getDetailedWeather(lat, lon);

                // 3. Generate Advisory
                let advisory = "Conditions are stable.";
                const rainChance = data.current.precipitation || 0;
                const windSpeed = data.current.wind_speed_10m;

                if (rainChance > 5) advisory = "Rain expected. Avoid spraying pesticides today.";
                else if (windSpeed > 20) advisory = "High winds detected. Secure tall crops if possible.";
                else if (data.current.temp > 35) advisory = "High temperature. Ensure irrigation for sensitive crops.";
                else advisory = "Good conditions for general farming activities.";

                // 4. Set State
                setWeather({
                    temp: Math.round(data.current.temp),
                    condition: weatherService.getWeatherCodeDescription(data.current.code),
                    humidity: data.current.humidity,
                    wind: Math.round(data.current.wind_speed_10m),
                    rainChance: data.current.precipitation || 0,
                    location: locationName,
                    advisory: advisory,
                    // 5-Day Forecast (Mocking Icon based on temp for now)
                    forecast: data.hourly.time
                        .filter((time, index) => index % 24 === 12)
                        .slice(0, 5)
                        .map((time, i) => ({
                            day: time.toLocaleDateString('en-US', { weekday: 'long' }),
                            temp: Math.round(data.hourly.temperature_2m[12 + (i * 24)]),
                            status: weatherService.getWeatherCodeDescription(data.hourly.weather_code[12 + (i * 24)]),
                            icon: <Sun size={24} className="text-amber-500" />
                        }))
                });

            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [user]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="w-12 h-12 text-[#D38B28] animate-spin" />
        </div>
    );

    if (error || !weather) return (
        <div className="min-h-screen flex flex-col items-center justify-center text-slate-400">
            <CloudRain size={48} className="mb-4" />
            <p>Weather data unavailable.</p>
        </div>
    );

    return (
        <div className="pb-24 pt-4 px-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8 glass-panel inline-flex px-6 py-3 rounded-full">
                <div className="bg-[#D38B28]/10 p-2 rounded-full">
                    <MapPin size={20} className="text-[#D38B28]" />
                </div>
                <div>
                    <h2 className="font-bold text-[#382920] dark:text-[#F3F6F1] leading-tight">{weather.location}</h2>
                    <p className="text-xs text-[#A1B9CD] uppercase tracking-wider font-bold">Live Weather</p>
                </div>
            </div>

            <CurrentWeather data={weather} />

            <div className="glass-panel p-6 rounded-2xl mb-8 flex items-start gap-4 border-l-4 border-l-[#D38B28] animate-fade-in-up">
                <div className="p-3 bg-[#D38B28]/10 rounded-xl shrink-0">
                    <CloudLightning className="text-[#D38B28]" size={28} />
                </div>
                <div>
                    <h4 className="font-bold text-[#382920] dark:text-[#F3F6F1] mb-2 text-lg">Farm Advisory</h4>
                    <p className="text-[#382920]/80 dark:text-[#A1B9CD] leading-relaxed text-base">
                        {weather.advisory}
                    </p>
                </div>
            </div>

            <h3 className="text-xl font-bold text-[#382920] dark:text-[#F3F6F1] mb-6 px-2">7-Day Forecast</h3>
            <ForecastList items={weather.forecast} />
        </div>
    );
};

export default Weather;
