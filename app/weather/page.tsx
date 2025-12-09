"use client"

import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from "lucide-react"
import { AgriOSCard } from "@/components/agrios/agrios-card"

export default function WeatherPage() {
  // Mock weather data
  const currentWeather = {
    condition: "Partly Cloudy",
    temp: 22,
    rainProbability: 25,
    windSpeed: 12,
    humidity: 65,
    visibility: 10,
  }

  const hourlyForecast = [
    { time: "12 PM", temp: 24, rain: 10, icon: "sun" },
    { time: "1 PM", temp: 25, rain: 15, icon: "sun" },
    { time: "2 PM", temp: 25, rain: 20, icon: "cloud" },
    { time: "3 PM", temp: 23, rain: 35, icon: "rain" },
    { time: "4 PM", temp: 21, rain: 40, icon: "rain" },
    { time: "5 PM", temp: 20, rain: 30, icon: "cloud" },
  ]

  const fiveDayForecast = [
    { day: "Tomorrow", high: 26, low: 18, condition: "Sunny", icon: "sun" },
    { day: "Dec 17", high: 24, low: 16, condition: "Cloudy", icon: "cloud" },
    { day: "Dec 18", high: 22, low: 14, condition: "Rainy", icon: "rain" },
    { day: "Dec 19", high: 20, low: 12, condition: "Rainy", icon: "rain" },
    { day: "Dec 20", high: 23, low: 15, condition: "Cloudy", icon: "cloud" },
  ]

  const getWeatherIcon = (iconType: string, size: "sm" | "lg" = "lg") => {
    const iconProps = size === "lg" ? { className: "w-12 h-12" } : { className: "w-6 h-6" }

    switch (iconType) {
      case "sun":
        return <Sun {...iconProps} className={`${iconProps.className} text-yellow-400`} />
      case "cloud":
        return <Cloud {...iconProps} className={`${iconProps.className} text-gray-400`} />
      case "rain":
        return <CloudRain {...iconProps} className={`${iconProps.className} text-sky-blue`} />
      default:
        return <Sun {...iconProps} />
    }
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-brand-green to-primary-brand-green/90 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold">Weather for Your Fields</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Current Weather Hero Card */}
        <div className="bg-gradient-to-br from-sky-blue to-sky-blue/80 text-white rounded-lg p-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-4xl font-bold">{currentWeather.temp}°C</p>
            <p className="text-lg mt-1">{currentWeather.condition}</p>
            <p className="text-sm opacity-90 mt-2">Rain: {currentWeather.rainProbability}%</p>
          </div>
          <div>{getWeatherIcon("cloud", "lg")}</div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-3 gap-3">
          <AgriOSCard className="text-center">
            <Wind className="w-6 h-6 text-soil-orange mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{currentWeather.windSpeed}</p>
            <p className="text-xs text-muted-foreground">km/h Wind</p>
          </AgriOSCard>
          <AgriOSCard className="text-center">
            <Droplets className="w-6 h-6 text-sky-blue mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{currentWeather.humidity}%</p>
            <p className="text-xs text-muted-foreground">Humidity</p>
          </AgriOSCard>
          <AgriOSCard className="text-center">
            <Eye className="w-6 h-6 text-primary-brand-green mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{currentWeather.visibility}</p>
            <p className="text-xs text-muted-foreground">km Visibility</p>
          </AgriOSCard>
        </div>

        {/* Hourly Forecast */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Hourly Forecast</h2>
          <div className="overflow-x-auto pb-2 -mx-4 px-4">
            <div className="flex gap-2 w-max">
              {hourlyForecast.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-2 p-3 bg-card border border-border rounded-lg min-w-24"
                >
                  <p className="text-xs font-medium text-muted-foreground">{item.time}</p>
                  {getWeatherIcon(item.icon, "sm")}
                  <p className="text-sm font-bold text-foreground">{item.temp}°</p>
                  <p className="text-xs text-sky-blue">{item.rain}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div>
          <h2 className="text-lg font-semibold mb-3">5-Day Forecast</h2>
          <div className="space-y-2">
            {fiveDayForecast.map((item, idx) => (
              <AgriOSCard key={idx} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{item.day}</p>
                  <p className="text-sm text-muted-foreground">{item.condition}</p>
                </div>
                <div className="flex items-center gap-4">
                  {getWeatherIcon(item.icon, "sm")}
                  <div className="text-right">
                    <p className="font-bold text-foreground">{item.high}°</p>
                    <p className="text-xs text-muted-foreground">{item.low}°</p>
                  </div>
                </div>
              </AgriOSCard>
            ))}
          </div>
        </div>

        {/* Farmer Alert */}
        <div className="bg-neutral-cream border-l-4 border-l-soil-orange rounded-lg p-4">
          <h3 className="font-semibold text-foreground mb-2">Weather Alert</h3>
          <p className="text-sm text-neutral-dark-text">
            Heavy rain expected on Dec 20-21. Delay pesticide spraying and cover sensitive crops if needed.
          </p>
        </div>
      </div>
    </div>
  )
}
