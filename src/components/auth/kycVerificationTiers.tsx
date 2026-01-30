"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface VerificationTier {
  id: string
  level: string
  badge: string
  badgeColor: string
  title: string
  requirements: string
  features: string[]
  borderColor?: string
}

const tiers: VerificationTier[] = [
  {
    id: "tier-1",
    level: "Tier 1",
    badge: "Basic",
    badgeColor: "bg-gray-400 text-white",
    title: "Phone Only",
    requirements: "Phone Only",
    features: ["USSD Access", "Basic HMO Plans"],
  },
  {
    id: "tier-2",
    level: "Tier 2",
    badge: "Standard",
    badgeColor: "bg-blue-500 text-white",
    title: "Phone + BVN",
    requirements: "Phone + BVN",
    features: ["All Tier 1 features", "Add dependants"],
  },
  {
    id: "tier-3",
    level: "Tier 3",
    badge: "Premium",
    badgeColor: "bg-accent text-accent-foreground",
    title: "NIN + Address",
    requirements: "NIN + Address",
    features: ["All Tier 2 features", "Education & Pension"],
    borderColor: "border-accent",
  },
  {
    id: "tier-4",
    level: "Tier 4",
    badge: "Corporate",
    badgeColor: "bg-primary text-white",
    title: "Full KYC",
    requirements: "Full KYC",
    features: ["All features unlocked", "Corporate accounts"],
  },
]

export function KycVerificationTiers() {
  const [selectedTier, setSelectedTier] = useState<string>("tier-3")
  const router = useRouter()

  const handleComplete = () => {
    console.log("[v0] Selected tier:", selectedTier)
    router.push("/dashboard")
  }

  return (
    <Card className="w-full max-w-2xl bg-white rounded-3xl shadow-lg p-8 md:p-10 border-2 border-primary/20">
      {/* Logo */}
      <div className="text-center mb-6">
        <h1 className="text-5xl font-bold tracking-tight">
          <span className="text-primary">ev</span>
          <span className="text-accent">a</span>
          <span className="text-primary">s</span>
        </h1>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-2">KYC Verification Tiers</h2>
        <p className="text-sm text-muted-foreground">Choose your verification level based on your needs</p>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {tiers.map((tier) => (
          <button
            key={tier.id}
            onClick={() => setSelectedTier(tier.id)}
            className={`text-left transition-all ${selectedTier === tier.id ? "scale-[1.02]" : "hover:scale-[1.01]"}`}
          >
            <Card
              className={`p-5 rounded-2xl border-2 ${
                tier.borderColor && selectedTier === tier.id
                  ? tier.borderColor + " border-4"
                  : selectedTier === tier.id
                    ? "border-primary"
                    : "border-border"
              } transition-all`}
            >
              {/* Tier Header */}
              <div className="flex items-center justify-between mb-3">
                <Badge className={`${tier.badgeColor} rounded-full px-3 py-1 text-xs font-medium`}>{tier.level}</Badge>
                <span className="text-sm text-muted-foreground">{tier.badge}</span>
              </div>

              {/* Tier Title */}
              <h3 className="font-semibold text-foreground mb-4">{tier.title}</h3>

              {/* Features List */}
              <div className="space-y-2">
                {tier.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary/60 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          </button>
        ))}
      </div>

      {/* Complete Button */}
      <Button
        onClick={handleComplete}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 rounded-xl text-base"
      >
        Complete Registration
      </Button>
    </Card>
  )
}
