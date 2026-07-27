"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { User, Phone, Mail, MapPin, Calendar, Edit2, Shield, ChevronRight } from "lucide-react"

export default function ProfilePage() {
  return (
    <DashboardShell title="Profile">
      <div className="max-w-2xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-black tracking-tight text-foreground">Profile</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your personal information</p>
        </div>

        {/* Profile hero */}
        <div
          className="rounded-2xl p-6 mb-6 text-white relative overflow-hidden animate-fade-in-up delay-75"
          style={{ background: "linear-gradient(135deg, #0d5e36 0%, #07321c 100%)" }}
        >
          <div className="flex items-center gap-5">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 relative"
              style={{ background: "rgba(252,204,3,0.2)", border: "3px solid rgba(252,204,3,0.4)" }}
            >
              AO
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-md">
                <Edit2 className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Adewale Okafor</h2>
              <p className="text-white/60 text-sm mt-0.5">Informal Sector User</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(252,204,3,0.15)", color: "var(--evas-gold-500)" }}>
                  KYC Verified
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.1)", color: "white" }}>
                  Member since 2024
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal info */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-100">
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <h3 className="text-sm font-bold text-foreground">Personal Information</h3>
            <button className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors">
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </button>
          </div>
          <div className="divide-y divide-border">
            {[
              { icon: User, label: "Full Name", value: "Adewale Okafor" },
              { icon: Phone, label: "Phone Number", value: "+234 803 123 4567" },
              { icon: Mail, label: "Email Address", value: "adewale@email.com" },
              { icon: MapPin, label: "State of Origin", value: "Lagos State" },
              { icon: Calendar, label: "Date of Birth", value: "March 15, 1990" },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-4 px-6 py-4">
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">{item.value}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Identity */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-150">
          <div className="px-6 py-5 border-b border-border">
            <h3 className="text-sm font-bold text-foreground">Identity & Verification</h3>
          </div>
          <div className="divide-y divide-border">
            {[
              { label: "NIN", value: "12345••••••", verified: true },
              { label: "BVN", value: "••••••••••••", verified: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">{item.value}</p>
                </div>
                {item.verified ? (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
                    ✓ Verified
                  </span>
                ) : (
                  <button className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--warning-bg)", color: "var(--warning)" }}>
                    Verify Now
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden animate-fade-in-up delay-200">
          {[
            { label: "Change PIN", icon: Shield, href: "#" },
            { label: "Linked Accounts", icon: User, href: "#" },
            { label: "Referral Program", icon: User, href: "#" },
          ].map((item) => {
            const Icon = item.icon
            return (
              <a key={item.label} href={item.href} className="flex items-center justify-between px-6 py-4 border-b border-border last:border-0 hover:bg-muted/40 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </a>
            )
          })}
        </div>
      </div>
    </DashboardShell>
  )
}
