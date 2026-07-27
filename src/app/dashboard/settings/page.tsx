"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { Bell, Shield, Moon, Sun, Globe, Smartphone, ChevronRight, ToggleLeft, ToggleRight } from "lucide-react"
import { useState } from "react"

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${enabled ? "bg-primary" : "bg-muted"}`}
      style={enabled ? { background: "var(--primary)" } : {}}
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${enabled ? "translate-x-5" : "translate-x-1"}`}
      />
    </button>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    planRenewal: true,
    transactions: true,
    promotions: false,
    twoFactor: true,
    biometric: false,
    darkMode: false,
    ussd: true,
  })

  const toggle = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <DashboardShell title="Settings">
      <div className="max-w-2xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-black tracking-tight text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your account preferences and security</p>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-75">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Bell className="w-4 h-4 text-yellow-600" />
            </div>
            <h2 className="text-sm font-bold text-foreground">Notifications</h2>
          </div>
          <div className="divide-y divide-border">
            {[
              { key: "planRenewal", label: "Plan Renewal Reminders", desc: "Get notified before your plan expires" },
              { key: "transactions", label: "Transaction Alerts", desc: "Alerts for every wallet activity" },
              { key: "promotions", label: "Promotions & Offers", desc: "Exclusive deals and new services" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <Toggle enabled={settings[item.key as keyof typeof settings]} onToggle={() => toggle(item.key as keyof typeof settings)} />
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-100">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Shield className="w-4 h-4 text-green-600" />
            </div>
            <h2 className="text-sm font-bold text-foreground">Security</h2>
          </div>
          <div className="divide-y divide-border">
            {[
              { key: "twoFactor", label: "Two-Factor Authentication", desc: "Require OTP on every login" },
              { key: "biometric", label: "Biometric Login", desc: "Use fingerprint or Face ID" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <Toggle enabled={settings[item.key as keyof typeof settings]} onToggle={() => toggle(item.key as keyof typeof settings)} />
              </div>
            ))}
            {[
              { label: "Change PIN", sub: "Update your 4-digit PIN" },
              { label: "Trusted Devices", sub: "Manage devices you've logged in from" },
              { label: "Login History", sub: "See recent account activity" },
            ].map((item) => (
              <button key={item.label} className="w-full flex items-center justify-between px-6 py-4 hover:bg-muted/40 transition-colors group">
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-150">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Globe className="w-4 h-4 text-purple-600" />
            </div>
            <h2 className="text-sm font-bold text-foreground">Preferences</h2>
          </div>
          <div className="divide-y divide-border">
            {[
              { key: "darkMode", label: "Dark Mode", desc: "Switch between light and dark themes", icon: Moon },
              { key: "ussd", label: "USSD Access", desc: "Allow USSD account access", icon: Smartphone },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.key} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <Toggle enabled={settings[item.key as keyof typeof settings]} onToggle={() => toggle(item.key as keyof typeof settings)} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-white rounded-2xl border border-destructive/20 overflow-hidden animate-fade-in-up delay-200">
          <div className="px-6 py-5 border-b border-border">
            <h2 className="text-sm font-bold text-destructive">Danger Zone</h2>
          </div>
          {[
            { label: "Deactivate Account", sub: "Temporarily disable your account", danger: false },
            { label: "Delete Account", sub: "Permanently remove all your data", danger: true },
          ].map((item) => (
            <button key={item.label} className={`w-full flex items-center justify-between px-6 py-4 border-b border-border last:border-0 hover:bg-red-50 transition-colors group ${item.danger ? "text-destructive" : ""}`}>
              <div className="text-left">
                <p className={`text-sm font-semibold ${item.danger ? "text-destructive" : "text-foreground"}`}>{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </DashboardShell>
  )
}
