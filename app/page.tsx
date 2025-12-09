"use client"
import { AgriOSQuickActionCard } from "@/components/agrios/agrios-quick-action-card"
import { AgriOSStatusBadge } from "@/components/agrios/agrios-status-badge"
import { Leaf, ShoppingCart, Users, AlertCircle, MessageCircle, Cloudy, FileText } from "lucide-react"

export default function HomePage() {
  // Mock data - would come from API/database
  const farmerName = "राज कुमार"
  const fieldStatus = "good"
  const landSize = "2.5 acres"
  const currentCrop = "Wheat"
  const daysIn = 45
  const nextAction = "Water in 2 days"

  const quickActions = [
    {
      icon: <MessageCircle className="w-6 h-6 text-white" />,
      title: "Ask Kisan Mitra AI",
      description: "Voice or chat",
      color: "bg-secondary-green-light",
    },
    {
      icon: <Cloudy className="w-6 h-6 text-white" />,
      title: "Check Weather",
      description: "Today & 5-day",
      color: "bg-sky-blue",
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-white" />,
      title: "Mandi Prices",
      description: "Nearby markets",
      color: "bg-soil-orange",
    },
    {
      icon: <Leaf className="w-6 h-6 text-white" />,
      title: "Soil Health",
      description: "N-P-K status",
      color: "bg-earth-brown",
    },
    {
      icon: <FileText className="w-6 h-6 text-white" />,
      title: "Gov. Schemes",
      description: "Your benefits",
      color: "bg-primary-brand-green",
    },
    {
      icon: <Users className="w-6 h-6 text-white" />,
      title: "Farm Community",
      description: "Ask neighbors",
      color: "bg-success-green",
    },
  ]

  const alerts = [
    "Government subsidy for drip irrigation extended till Dec 31",
    "Heavy rain expected on Dec 20-21, delay pesticide spray",
    "Wheat prices up 5% in Indore mandi",
  ]

  return (
    <div className="pb-24">
      {/* Header Section */}
      <div className="bg-gradient-to-b from-primary-brand-green to-primary-brand-green/90 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold mb-1">नमस्ते, {farmerName}</h1>
          <p className="text-sm opacity-90">Today, 15 Dec 2025</p>
          <p className="text-xs opacity-75 mt-2">Showing your field status</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Main Field Status Card */}
        <div className="bg-gradient-to-r from-success-green/10 to-secondary-green-light/10 rounded-lg border-2 border-success-green/30 p-5 flex gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <AgriOSStatusBadge status={fieldStatus} label="सब कुछ ठीक है" icon={<Leaf className="w-4 h-4" />} />
            </div>
            <p className="text-sm text-neutral-secondary-text mb-2">Based on weather, soil, and crop cycle</p>
            <div className="space-y-1">
              <p className="text-xs font-medium">
                <span className="text-muted-foreground">Land:</span> {landSize}
              </p>
              <p className="text-xs font-medium">
                <span className="text-muted-foreground">Crop:</span> {currentCrop} ({daysIn} days in)
              </p>
              <p className="text-sm font-semibold text-primary-brand-green mt-2">{nextAction}</p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Leaf className="w-16 h-16 text-success-green/60" />
          </div>
        </div>

        {/* Quick Actions Section */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Today's Tasks (One Tap)</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {quickActions.map((action, idx) => (
              <AgriOSQuickActionCard
                key={idx}
                icon={action.icon}
                title={action.title}
                description={action.description}
              />
            ))}
          </div>
        </div>

        {/* Alerts Ticker */}
        <div className="bg-neutral-cream border-l-4 border-l-soil-orange rounded-lg p-4">
          <h3 className="text-xs font-semibold text-neutral-secondary-text uppercase mb-3">Important Updates</h3>
          <div className="space-y-2 text-sm">
            {alerts.map((alert, idx) => (
              <div key={idx} className="flex gap-2">
                <AlertCircle className="w-4 h-4 text-soil-orange flex-shrink-0 mt-0.5" />
                <p className="text-neutral-dark-text">{alert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
