"use client"

import { useState } from "react"
import { ChevronDown, CheckCircle, AlertCircle, XCircle } from "lucide-react"
import { AgriOSButton } from "@/components/agrios/agrios-button"
import { cn } from "@/lib/utils"

interface Scheme {
  id: string
  name: string
  status: "eligible" | "applied" | "not-eligible"
  description: string
  benefits: string
  eligibility: string
  howToApply: string
}

export default function SchemesPage() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const schemes: Scheme[] = [
    {
      id: "pm-kisan",
      name: "PM Kisan Samman Nidhi",
      status: "applied",
      description: "Direct income support scheme for farmers",
      benefits: "₹6,000 per year in 3 equal installments of ₹2,000 every 4 months to all landholding farmers",
      eligibility: "All landholding farmers irrespective of farm size. Excludes high-income farmers.",
      howToApply: "Visit your nearest CSC or apply online on pm-kisan.gov.in",
    },
    {
      id: "soil-health",
      name: "Soil Health Card Scheme",
      status: "eligible",
      description: "Free soil testing and card provision",
      benefits:
        "Free soil testing every 2 years, customized fertilizer recommendations, health card with nutrients status",
      eligibility: "All farmers with landholding. Completely free of cost.",
      howToApply: "Contact your local agricultural department or visit nearest soil testing lab",
    },
    {
      id: "crop-insurance",
      name: "Pradhan Mantri Fasal Bima Yojana",
      status: "eligible",
      description: "Crop insurance with subsidized premiums",
      benefits: "Full coverage against crop failure, pest attacks, and natural disasters. Subsidized premium rates.",
      eligibility: "All farmers growing notified crops in notified areas",
      howToApply: "Visit your nearest bank or insurance agent during crop sowing season",
    },
    {
      id: "irrigation",
      name: "Per Drop More Crop",
      status: "not-eligible",
      description: "Subsidy for drip and sprinkler irrigation",
      benefits: "40-50% subsidy on drip/sprinkler systems. Reduces water usage by 60%.",
      eligibility:
        "Requires minimum 1 hectare landholding in irrigated area with water source. Current landholding too small.",
      howToApply: "Not applicable for your current landholding size",
    },
    {
      id: "farm-mechanization",
      name: "Farm Mechanization Subsidy",
      status: "eligible",
      description: "Subsidies for farm equipment purchase",
      benefits: "20-50% subsidy on tractors, harvesters, and other farm machinery depending on region",
      eligibility:
        "Small and marginal farmers, SC/ST farmers eligible for higher subsidies. Landholding of 1-5 hectares preferred.",
      howToApply: "Apply through district agricultural office with land documents",
    },
    {
      id: "solar-pump",
      name: "PM Kusum Scheme",
      status: "applied",
      description: "Solar pump installation and electricity support",
      benefits: "Free solar pumps or 90% subsidy, free electricity for 25 years",
      eligibility: "All farmers with agricultural land and water source",
      howToApply: "Register on pmkusum.mnre.gov.in or visit your district office",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "eligible":
        return <CheckCircle className="w-5 h-5 text-success-green" />
      case "applied":
        return <AlertCircle className="w-5 h-5 text-soil-orange" />
      case "not-eligible":
        return <XCircle className="w-5 h-5 text-warning-red" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "eligible":
        return "Eligible"
      case "applied":
        return "Applied"
      case "not-eligible":
        return "Not Eligible"
      default:
        return ""
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "eligible":
        return "bg-success-green/10 text-success-green"
      case "applied":
        return "bg-soil-orange/10 text-soil-orange"
      case "not-eligible":
        return "bg-warning-red/10 text-warning-red"
      default:
        return ""
    }
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-brand-green to-primary-brand-green/90 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold">Government Schemes</h1>
          <p className="text-sm opacity-90 mt-1">Schemes you can access</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Status Summary */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-success-green/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-success-green">2</p>
            <p className="text-xs text-muted-foreground mt-1">Eligible</p>
          </div>
          <div className="bg-soil-orange/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-soil-orange">2</p>
            <p className="text-xs text-muted-foreground mt-1">Applied</p>
          </div>
          <div className="bg-warning-red/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-warning-red">2</p>
            <p className="text-xs text-muted-foreground mt-1">Not Eligible</p>
          </div>
        </div>

        {/* Schemes List */}
        <div className="space-y-3">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
              {/* Accordion Header */}
              <button
                onClick={() => setExpanded(expanded === scheme.id ? null : scheme.id)}
                className="w-full px-4 py-4 flex items-center justify-between hover:bg-neutral-light-gray/50 transition-colors"
              >
                <div className="flex items-start gap-3 flex-1 text-left">
                  {getStatusIcon(scheme.status)}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm">{scheme.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{scheme.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-3">
                  <span
                    className={cn(
                      "px-2 py-1 rounded text-xs font-medium whitespace-nowrap",
                      getStatusColor(scheme.status),
                    )}
                  >
                    {getStatusText(scheme.status)}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform",
                      expanded === scheme.id && "rotate-180",
                    )}
                  />
                </div>
              </button>

              {/* Accordion Body */}
              {expanded === scheme.id && (
                <div className="border-t border-border px-4 py-4 bg-neutral-light-gray/30 space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-2">Benefits</h4>
                    <p className="text-sm text-foreground leading-relaxed">{scheme.benefits}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-2">Eligibility</h4>
                    <p className="text-sm text-foreground leading-relaxed">{scheme.eligibility}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-2">How to Apply</h4>
                    <p className="text-sm text-foreground leading-relaxed">{scheme.howToApply}</p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    {scheme.status === "eligible" && (
                      <AgriOSButton size="md" className="flex-1">
                        Apply Now
                      </AgriOSButton>
                    )}
                    {scheme.status === "applied" && (
                      <AgriOSButton variant="secondary" size="md" className="flex-1">
                        View Application
                      </AgriOSButton>
                    )}
                    {scheme.status !== "not-eligible" && (
                      <AgriOSButton variant="tertiary" size="md" className="flex-1">
                        Learn More
                      </AgriOSButton>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Help Card */}
        <div className="mt-6 bg-neutral-cream border-l-4 border-l-soil-orange rounded-lg p-4">
          <h3 className="font-semibold text-foreground mb-2">Need Help?</h3>
          <p className="text-sm text-neutral-dark-text mb-3">
            Ask Kisan Mitra AI about which schemes match your profile and how to apply.
          </p>
          <AgriOSButton size="md" variant="primary" className="w-full">
            Ask AI Now
          </AgriOSButton>
        </div>
      </div>
    </div>
  )
}
