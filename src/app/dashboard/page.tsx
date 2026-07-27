"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import {
  Heart, GraduationCap, Landmark, Wifi, Phone, Wallet,
  ArrowUpRight, ArrowDownLeft, TrendingUp, Bell, Eye, EyeOff, ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const serviceCards = [
  {
    href: "/dashboard/wallet",
    icon: Wallet,
    label: "Wallet",
    description: "View balance & transactions",
    iconBg: "#dcfce7",
    iconColor: "#16a34a",
  },
  {
    href: "/dashboard/health",
    icon: Heart,
    label: "Health Plans",
    description: "HMO coverage & renewal",
    iconBg: "#fee2e2",
    iconColor: "#dc2626",
  },
  {
    href: "/dashboard/education",
    icon: GraduationCap,
    label: "Education",
    description: "Scholarships & savings",
    iconBg: "#dbeafe",
    iconColor: "#2563eb",
  },
  {
    href: "/dashboard/retirement",
    icon: Landmark,
    label: "Retirement",
    description: "Pension & savings growth",
    iconBg: "#ede9fe",
    iconColor: "#7c3aed",
  },
  {
    href: "/dashboard/buy-data",
    icon: Wifi,
    label: "Buy Data",
    description: "Internet bundles",
    iconBg: "#ffedd5",
    iconColor: "#ea580c",
  },
  {
    href: "/dashboard/buy-airtime",
    icon: Phone,
    label: "Buy Airtime",
    description: "Top-up any network",
    iconBg: "#fef9c3",
    iconColor: "#ca8a04",
  },
]

const recentActivity = [
  {
    label: "Health Plan Renewal",
    sub: "Basic HMO — GreenCare",
    amount: "-₦1,800",
    type: "debit",
    date: "Today",
    time: "09:14 AM",
  },
  {
    label: "Wallet Top-Up",
    sub: "Via Safe Haven Bank",
    amount: "+₦50,000",
    type: "credit",
    date: "Yesterday",
    time: "03:32 PM",
  },
  {
    label: "MTN Airtime",
    sub: "08031234567",
    amount: "-₦500",
    type: "debit",
    date: "Jul 25",
    time: "11:05 AM",
  },
  {
    label: "Education Savings",
    sub: "Children's Fund Deposit",
    amount: "-₦5,000",
    type: "debit",
    date: "Jul 24",
    time: "08:20 AM",
  },
]

export default function DashboardPage() {
  const [balanceVisible, setBalanceVisible] = useState(true)

  return (
    <DashboardShell title="Dashboard">
      {/* ── Welcome Header ─────────────────────────────── */}
      <div className="flex items-start justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-foreground">
            Good morning, Adewale 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1.5">
            Here's what's happening with your account today
          </p>
        </div>
        <Link
          href="/dashboard/notifications"
          className="relative p-2.5 rounded-xl bg-white border border-border hover:bg-muted transition-colors hidden sm:flex items-center justify-center"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </Link>
      </div>

      {/* ── Top Stats Row ───────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Balance Card (hero card) */}
        <div className="balance-card lg:col-span-2 rounded-2xl p-6 text-white relative overflow-hidden animate-fade-in-up delay-75">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-1">
              <p className="text-white/70 text-sm font-medium">Account Balance</p>
              <button
                onClick={() => setBalanceVisible(!balanceVisible)}
                className="text-white/60 hover:text-white transition-colors p-1"
              >
                {balanceVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="mb-1">
              <span className="text-4xl font-black tracking-tight">
                {balanceVisible ? "₦128,400.00" : "••••••••"}
              </span>
            </div>
            <p className="text-white/50 text-sm mb-6">Safe Haven · via Shimi · 8098765432</p>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/wallet"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
              >
                Top Up
              </Link>
              <Link
                href="/dashboard/health"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
              >
                🔄 Renew Plan
              </Link>
            </div>
          </div>

          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #FCCC03, transparent)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-[0.06] pointer-events-none"
            style={{ background: "white", transform: "translate(-30%, 30%)" }} />
        </div>

        {/* Active Plan Card */}
        <div className="bg-white rounded-2xl p-6 border border-border flex flex-col justify-between animate-fade-in-up delay-100">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Plan</span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Active
              </span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-0.5">EVAS Family Plus</h3>
            <p className="text-sm text-muted-foreground mb-4">GreenCare HMO</p>

            <div className="flex items-center justify-between py-3 border-t border-border">
              <span className="text-sm text-muted-foreground">Renews</span>
              <span className="text-sm font-semibold text-foreground">2026-08-01</span>
            </div>
            <div className="flex items-center justify-between py-3 border-t border-border">
              <span className="text-sm text-muted-foreground">Premium</span>
              <span className="text-sm font-bold" style={{ color: "var(--primary)" }}>₦18,500/mo</span>
            </div>
          </div>

          <Link
            href="/dashboard/health"
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-secondary"
            style={{ borderColor: "var(--primary)", color: "var(--primary)" }}
          >
            Manage Plan <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ── Stats Mini Cards ─────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "This Month Spent", value: "₦7,300", change: "+12%", up: false, icon: ArrowDownLeft },
          { label: "Renewal In", value: "12 Days", change: "Renew Soon", up: false, icon: Bell, warn: true },
          { label: "Education Fund", value: "₦45,000", change: "45% of goal", up: true, icon: GraduationCap },
          { label: "Pension Savings", value: "₦125,000", change: "+8.5% p.a.", up: true, icon: TrendingUp },
        ].map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className={`bg-white rounded-2xl p-5 border border-border animate-fade-in-up`} style={{ animationDelay: `${(i + 1) * 50}ms` }}>
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs font-medium text-muted-foreground leading-tight">{stat.label}</p>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${stat.warn ? "bg-orange-100" : "bg-secondary"}`}>
                  <Icon className={`w-4 h-4 ${stat.warn ? "text-orange-500" : "text-primary"}`} />
                </div>
              </div>
              <p className="text-xl font-black tracking-tight text-foreground">{stat.value}</p>
              <p className={`text-xs font-medium mt-1 ${stat.up ? "text-green-600" : stat.warn ? "text-orange-500" : "text-red-500"}`}>
                {stat.change}
              </p>
            </div>
          )
        })}
      </div>

      {/* ── Main Content Grid ────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Services Grid */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Services</h2>
            <Link href="/dashboard" className="text-sm font-medium hover:underline" style={{ color: "var(--primary)" }}>
              View all
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {serviceCards.map((svc, idx) => {
              const Icon = svc.icon
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="service-card bg-white rounded-2xl p-5 border border-border flex flex-col items-start gap-3 group animate-fade-in-up"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: svc.iconBg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: svc.iconColor }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{svc.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{svc.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-200">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-foreground">Recent Activity</h2>
            <Link href="/dashboard/wallet" className="text-xs font-medium hover:underline" style={{ color: "var(--primary)" }}>
              See all
            </Link>
          </div>

          <div className="space-y-4">
            {recentActivity.map((tx, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    tx.type === "credit" ? "bg-green-100" : "bg-red-50"
                  }`}
                >
                  {tx.type === "credit" ? (
                    <ArrowDownLeft className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-tight truncate">{tx.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{tx.sub}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-sm font-bold ${tx.type === "credit" ? "text-green-600" : "text-red-500"}`}>
                    {tx.amount}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{tx.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
