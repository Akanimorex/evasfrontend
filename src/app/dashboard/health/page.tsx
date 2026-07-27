"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { Shield, Users, Check, AlertCircle, Calendar, ChevronRight } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    id: "family",
    name: "Family HMO Plan",
    price: "₦18,500",
    period: "/month",
    coverage: "Up to 6 dependants, full specialist coverage",
    benefits: ["Specialist care", "Emergency coverage", "Lab tests included", "Dental & vision", "Mental health support"],
    beneficiaries: 4,
    status: "active",
    renewDate: "Aug 01, 2026",
    badge: "Current Plan",
    badgeStyle: { background: "var(--success-bg)", color: "var(--success)" },
    cardStyle: { border: "2px solid var(--primary)" },
  },
  {
    id: "basic",
    name: "Basic HMO Plan",
    price: "₦3,500",
    period: "/month",
    coverage: "Individual coverage, general consultation",
    benefits: ["General consultation", "Basic medications", "Annual checkup", "Outpatient care"],
    beneficiaries: 1,
    status: "inactive",
    renewDate: null,
    badge: null,
    badgeStyle: {},
    cardStyle: {},
  },
  {
    id: "premium",
    name: "Premium HMO Plan",
    price: "₦28,000",
    period: "/month",
    coverage: "All services + international coverage",
    benefits: ["All Family plan benefits", "International coverage", "Private room hospitalization", "Air ambulance", "24/7 telemedicine"],
    beneficiaries: 6,
    status: "inactive",
    renewDate: null,
    badge: "Most Popular",
    badgeStyle: { background: "var(--evas-gold-500)", color: "#0a2e1a" },
    cardStyle: {},
  },
]

export default function HealthPage() {
  return (
    <DashboardShell title="Health Plans">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Health Plans</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your HMO coverage and health benefits</p>
      </div>

      {/* Active Plan Banner */}
      <div
        className="rounded-2xl p-6 mb-8 flex items-center justify-between gap-4 animate-fade-in-up delay-75"
        style={{ background: "linear-gradient(135deg, #0d5e36, #0a4a2a)", color: "white" }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-0.5">Currently Active</p>
            <h3 className="text-white font-bold text-lg">EVAS Family Plus — GreenCare HMO</h3>
            <div className="flex items-center gap-4 mt-1.5">
              <span className="text-white/60 text-sm flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Renews Aug 01, 2026
              </span>
              <span className="text-white/60 text-sm flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> 4 beneficiaries
              </span>
            </div>
          </div>
        </div>
        <button
          className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90"
          style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
        >
          🔄 Renew Now
        </button>
      </div>

      {/* Renewal alert */}
      <div
        className="rounded-2xl p-4 mb-8 flex items-start gap-3 animate-fade-in-up delay-100"
        style={{ background: "var(--warning-bg)", border: "1px solid rgba(217,119,6,0.2)" }}
      >
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--warning)" }} />
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--warning)" }}>
            Your plan renews in 5 days
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            Ensure your wallet has sufficient funds to avoid service interruption.
          </p>
        </div>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {plans.map((plan, idx) => (
          <div
            key={plan.id}
            className="bg-white rounded-2xl p-6 flex flex-col border border-border service-card animate-fade-in-up relative"
            style={{ ...plan.cardStyle, animationDelay: `${idx * 100}ms` }}
          >
            {plan.badge && (
              <span
                className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full"
                style={plan.badgeStyle}
              >
                {plan.badge}
              </span>
            )}

            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
              style={{ background: plan.status === "active" ? "var(--success-bg)" : "var(--secondary)" }}>
              <Shield className="w-6 h-6" style={{ color: plan.status === "active" ? "var(--success)" : "var(--muted-foreground)" }} />
            </div>

            <h3 className="text-base font-bold text-foreground mb-1">{plan.name}</h3>
            <p className="text-xs text-muted-foreground mb-4">{plan.coverage}</p>

            <div className="mb-5">
              <span className="text-2xl font-black tracking-tight text-foreground">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </div>

            <ul className="space-y-2 mb-6 flex-1">
              {plan.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
              <Users className="w-4 h-4" />
              <span>{plan.beneficiaries} beneficiari{plan.beneficiaries === 1 ? "y" : "es"}</span>
            </div>

            {plan.status === "active" ? (
              <div className="flex flex-col gap-2">
                <Link
                  href="/dashboard/active-plan"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-secondary"
                  style={{ borderColor: "var(--primary)", color: "var(--primary)" }}
                >
                  Manage Plan <ChevronRight className="w-4 h-4" />
                </Link>
                <button
                  className="py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: "var(--primary)" }}
                >
                  Renew Plan
                </button>
              </div>
            ) : (
              <button
                className="py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-secondary border border-border"
                style={{ color: "var(--foreground)" }}
              >
                Switch to This Plan
              </button>
            )}
          </div>
        ))}
      </div>

      {/* HMO Portal Link */}
      <Link
        href="/dashboard/hmo-portal"
        className="flex items-center justify-between p-5 bg-white rounded-2xl border border-border hover:shadow-md transition-all animate-fade-in-up delay-300 group"
      >
        <div>
          <p className="text-sm font-bold text-foreground">Find a Hospital</p>
          <p className="text-xs text-muted-foreground mt-0.5">Search accredited hospitals near you</p>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
      </Link>
    </DashboardShell>
  )
}
