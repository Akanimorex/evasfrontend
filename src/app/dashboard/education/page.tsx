"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { GraduationCap, BookOpen, Award, TrendingUp, ExternalLink, ChevronRight, Plus } from "lucide-react"

const resources = [
  {
    icon: Award,
    title: "Scholarships",
    description: "Federal and state government scholarships available for Nigerian students",
    count: "24 Active",
    color: "#dbeafe",
    iconColor: "#2563eb",
    action: "Browse Scholarships",
  },
  {
    icon: BookOpen,
    title: "Educational Grants",
    description: "Grants from NGOs, international bodies, and the Nigerian government",
    count: "12 Open",
    color: "#dcfce7",
    iconColor: "#16a34a",
    action: "Explore Grants",
  },
  {
    icon: GraduationCap,
    title: "Student Support",
    description: "Financial aid, bursaries, and student assistance programs",
    count: "8 Programs",
    color: "#ede9fe",
    iconColor: "#7c3aed",
    action: "Get Support",
  },
  {
    icon: TrendingUp,
    title: "Learning Resources",
    description: "Free online courses, tutorials, and skill development programs",
    count: "150+ Courses",
    color: "#ffedd5",
    iconColor: "#ea580c",
    action: "Start Learning",
  },
]

export default function EducationPage() {
  return (
    <DashboardShell title="Education">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Education</h1>
        <p className="text-muted-foreground text-sm mt-1">Scholarships, grants, and education savings programs</p>
      </div>

      {/* Education Savings Hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Children's Fund */}
        <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-75">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-foreground">Children's Education Fund</h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
              Active
            </span>
          </div>

          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Current</p>
              <p className="text-2xl font-black text-foreground">₦45,000</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Target</p>
              <p className="text-lg font-bold text-muted-foreground">₦100,000</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden mb-2">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: "45%", background: "var(--primary)" }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: "var(--primary)" }}>45% Complete</span>
            <span className="text-xs text-muted-foreground">₦55,000 remaining</span>
          </div>

          <div className="flex gap-2 mt-5">
            <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: "var(--primary)" }}>
              Add Funds
            </button>
            <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-border text-foreground hover:bg-muted transition-colors">
              History
            </button>
          </div>
        </div>

        {/* Start new savings */}
        <div className="rounded-2xl p-6 border border-dashed border-primary/30 bg-secondary/40 flex flex-col justify-between animate-fade-in-up delay-100">
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Plus className="w-6 h-6" style={{ color: "var(--primary)" }} />
            </div>
            <h3 className="text-base font-bold text-foreground mb-2">Start New Savings Plan</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Save for your child's future education with flexible monthly contributions from ₦500. Earn up to 10% annual returns.
            </p>
          </div>
          <button
            className="mt-6 w-full py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
          >
            Create Savings Plan
          </button>
        </div>
      </div>

      {/* Resources grid */}
      <div className="mb-4 animate-fade-in-up delay-150">
        <h2 className="text-lg font-bold text-foreground mb-5">Education Resources</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {resources.map((res, idx) => {
            const Icon = res.icon
            return (
              <div
                key={res.title}
                className="bg-white rounded-2xl p-6 border border-border service-card flex items-start gap-4 animate-fade-in-up"
                style={{ animationDelay: `${(idx + 2) * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: res.color }}>
                  <Icon className="w-6 h-6" style={{ color: res.iconColor }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-bold text-foreground">{res.title}</h3>
                    <span className="text-xs font-semibold text-muted-foreground">{res.count}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{res.description}</p>
                  <button className="flex items-center gap-1 text-xs font-semibold" style={{ color: "var(--primary)" }}>
                    {res.action} <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Coming soon */}
      <div
        className="rounded-2xl p-5 flex items-center gap-4 animate-fade-in-up delay-400 mt-5"
        style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
      >
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <TrendingUp className="w-5 h-5" style={{ color: "var(--primary)" }} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-foreground">Education Investment Account</p>
          <p className="text-xs text-muted-foreground mt-0.5">Coming soon — earn guaranteed returns on your child's education savings</p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}>
          Soon
        </span>
      </div>
    </DashboardShell>
  )
}
