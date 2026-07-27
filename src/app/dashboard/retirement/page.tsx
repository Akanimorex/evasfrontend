"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { Landmark, TrendingUp, FileText, Plus, ArrowUpRight, Download } from "lucide-react"

const contributionHistory = [
  { month: "Jul 2026", amount: "₦1,200", type: "Voluntary", status: "Confirmed" },
  { month: "Jun 2026", amount: "₦1,200", type: "Voluntary", status: "Confirmed" },
  { month: "May 2026", amount: "₦1,200", type: "Voluntary", status: "Confirmed" },
  { month: "Apr 2026", amount: "₦1,200", type: "Voluntary", status: "Confirmed" },
  { month: "Mar 2026", amount: "₦1,200", type: "Voluntary", status: "Confirmed" },
]

export default function RetirementPage() {
  return (
    <DashboardShell title="Retirement">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Retirement</h1>
        <p className="text-muted-foreground text-sm mt-1">Track your pension savings and RSA information</p>
      </div>

      {/* Top grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Savings Progress */}
        <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-75">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-foreground">Retirement Savings</h3>
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-purple-600" />
            </div>
          </div>

          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Saved</p>
              <p className="text-3xl font-black text-foreground">₦125,000</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Target</p>
              <p className="text-lg font-bold text-muted-foreground">₦500,000</p>
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden mb-2">
            <div
              className="h-full rounded-full"
              style={{ width: "25%", background: "linear-gradient(90deg, #7c3aed, #a855f7)" }}
            />
          </div>
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-semibold text-purple-600">25% Complete</span>
            <span className="text-xs text-muted-foreground">₦375,000 to go</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/50 rounded-xl p-3">
              <p className="text-xs text-muted-foreground mb-1">Monthly</p>
              <p className="text-sm font-bold text-foreground">₦1,200</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-3">
              <p className="text-xs text-muted-foreground mb-1">Annual Return</p>
              <p className="text-sm font-bold text-green-600">8.5%</p>
            </div>
          </div>

          <button
            className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "var(--primary)" }}
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Make Contribution
          </button>
        </div>

        {/* Pension Benefits */}
        <div
          className="rounded-2xl p-6 text-white animate-fade-in-up delay-100 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0d5e36 0%, #07321c 100%)" }}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold">Pension Benefits</h3>
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: "Pension Provider", value: "ARM Pension Managers" },
                { label: "RSA Number", value: "PEN-2025-001847" },
                { label: "Monthly Contribution", value: "₦1,200" },
                { label: "Total Saved", value: "₦125,000" },
                { label: "Est. Annual Return", value: "8.5% p.a." },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <span className="text-white/70 text-sm">{item.label}</span>
                  <span className="font-bold text-sm" style={{ color: "var(--evas-gold-500)" }}>{item.value}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-5">
              <button className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-white/15 border border-white/20 hover:bg-white/25 transition-all flex items-center justify-center gap-2">
                <FileText className="w-3.5 h-3.5" /> Statement
              </button>
              <button className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-white/15 border border-white/20 hover:bg-white/25 transition-all flex items-center justify-center gap-2">
                <ArrowUpRight className="w-3.5 h-3.5" /> Transfer
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #FCCC03, transparent)", transform: "translate(30%, -30%)" }} />
        </div>
      </div>

      {/* Contribution History */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden animate-fade-in-up delay-200">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-base font-bold text-foreground">Contribution History</h2>
          <button className="text-xs font-semibold px-4 py-2 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors flex items-center gap-2">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
        <div className="divide-y divide-border">
          {contributionHistory.map((c, idx) => (
            <div key={idx} className="flex items-center justify-between px-6 py-4 hover:bg-muted/40 transition-colors">
              <div>
                <p className="text-sm font-semibold text-foreground">{c.month}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.type} Contribution</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">{c.amount}</p>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  )
}
