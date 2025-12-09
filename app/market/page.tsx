"use client"

import { useState } from "react"
import { TrendingUp, TrendingDown, MapPin } from "lucide-react"
import { AgriOSCard } from "@/components/agrios/agrios-card"

export default function MarketPage() {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filters = ["All", "Wheat", "Rice", "Pulses", "Vegetables"]

  const marketData = [
    {
      market: "Indore Mandi",
      distance: "12 km",
      crop: "Wheat",
      price: "2450",
      trend: "up",
      percentage: 5.2,
      unit: "per quintal",
    },
    {
      market: "Bhopal Market",
      distance: "28 km",
      crop: "Wheat",
      price: "2380",
      trend: "down",
      percentage: -2.1,
      unit: "per quintal",
    },
    {
      market: "Dewas Mandi",
      distance: "35 km",
      crop: "Rice",
      price: "3100",
      trend: "up",
      percentage: 3.8,
      unit: "per quintal",
    },
    {
      market: "Ujjain Market",
      distance: "45 km",
      crop: "Wheat",
      price: "2420",
      trend: "flat",
      percentage: 0.0,
      unit: "per quintal",
    },
    {
      market: "Ratlam Mandi",
      distance: "52 km",
      crop: "Pulses",
      price: "5600",
      trend: "up",
      percentage: 7.3,
      unit: "per quintal",
    },
    {
      market: "Khandwa Market",
      distance: "68 km",
      crop: "Rice",
      price: "3050",
      trend: "down",
      percentage: -1.5,
      unit: "per quintal",
    },
  ]

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-brand-green to-primary-brand-green/90 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold">Mandi Prices Near You</h1>
          <p className="text-sm opacity-90 mt-1">Real-time market rates</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Filter Chips */}
        <div className="overflow-x-auto pb-2 -mx-4 px-4">
          <div className="flex gap-2 w-max">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter.toLowerCase())}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all whitespace-nowrap ${
                  selectedFilter === filter.toLowerCase()
                    ? "bg-primary-brand-green text-white"
                    : "bg-neutral-light-gray text-neutral-dark-text hover:bg-neutral-light-gray/80"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Market List */}
        <div className="space-y-3">
          {marketData.map((item, idx) => (
            <AgriOSCard key={idx} hoverable className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{item.market}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{item.distance}</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{item.crop}</p>
              </div>

              <div className="text-right">
                <p className="font-bold text-lg text-primary-brand-green">₹{item.price}</p>
                <p className="text-xs text-muted-foreground">{item.unit}</p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
                    item.trend === "up"
                      ? "bg-success-green/10 text-success-green"
                      : item.trend === "down"
                        ? "bg-warning-red/10 text-warning-red"
                        : "bg-neutral-light-gray text-muted-foreground"
                  }`}
                >
                  {item.trend === "up" && <TrendingUp className="w-3 h-3" />}
                  {item.trend === "down" && <TrendingDown className="w-3 h-3" />}
                  {Math.abs(item.percentage)}%
                </div>
              </div>
            </AgriOSCard>
          ))}
        </div>

        {/* Price Info Card */}
        <AgriOSCard className="bg-neutral-cream border-l-4 border-l-soil-orange">
          <h3 className="font-semibold text-foreground mb-2">Pricing Tips</h3>
          <ul className="space-y-2 text-sm text-neutral-dark-text">
            <li className="flex gap-2">
              <span className="text-soil-orange">•</span>
              <span>Prices updated hourly from AGMARKNET</span>
            </li>
            <li className="flex gap-2">
              <span className="text-soil-orange">•</span>
              <span>Green up arrow = prices rising, good time to sell</span>
            </li>
            <li className="flex gap-2">
              <span className="text-soil-orange">•</span>
              <span>Red down arrow = prices falling, wait for recovery</span>
            </li>
          </ul>
        </AgriOSCard>
      </div>
    </div>
  )
}
