"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { ArrowUpRight, ArrowDownLeft, Plus, Send, Eye, EyeOff, RefreshCw, Download } from "lucide-react"
import { useState } from "react"

const transactions = [
  { label: "Health Plan Renewal", sub: "Basic HMO — GreenCare", amount: "-₦1,800", type: "debit", date: "Jul 27, 2026", time: "09:14 AM", category: "Health" },
  { label: "Wallet Top-Up", sub: "Via Safe Haven Bank", amount: "+₦50,000", type: "credit", date: "Jul 26, 2026", time: "03:32 PM", category: "Deposit" },
  { label: "MTN Airtime", sub: "08031234567", amount: "-₦500", type: "debit", date: "Jul 25, 2026", time: "11:05 AM", category: "Airtime" },
  { label: "Education Savings", sub: "Children's Fund Deposit", amount: "-₦5,000", type: "debit", date: "Jul 24, 2026", time: "08:20 AM", category: "Education" },
  { label: "MTN Data Bundle", sub: "08031234567 — 5GB", amount: "-₦1,500", type: "debit", date: "Jul 22, 2026", time: "02:45 PM", category: "Data" },
  { label: "Wallet Top-Up", sub: "Via Opay", amount: "+₦20,000", type: "credit", date: "Jul 20, 2026", time: "10:00 AM", category: "Deposit" },
  { label: "Pension Contribution", sub: "Monthly Auto-debit", amount: "-₦1,200", type: "debit", date: "Jul 15, 2026", time: "07:00 AM", category: "Retirement" },
]

const categoryColors: Record<string, { bg: string; text: string }> = {
  Health:     { bg: "#fee2e2", text: "#dc2626" },
  Deposit:    { bg: "#dcfce7", text: "#16a34a" },
  Airtime:    { bg: "#fef9c3", text: "#ca8a04" },
  Education:  { bg: "#dbeafe", text: "#2563eb" },
  Data:       { bg: "#ffedd5", text: "#ea580c" },
  Retirement: { bg: "#ede9fe", text: "#7c3aed" },
}

export default function WalletPage() {
  const [balanceVisible, setBalanceVisible] = useState(true)

  return (
    <DashboardShell title="Wallet">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Wallet</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your balance and transactions</p>
      </div>

      {/* Balance Hero */}
      <div className="balance-card rounded-2xl p-8 mb-6 text-white relative overflow-hidden animate-fade-in-up delay-75">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white/70 text-sm font-medium">Total Balance</span>
            <button
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="text-white/50 hover:text-white transition-colors"
            >
              {balanceVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-5xl font-black tracking-tight mb-1">
            {balanceVisible ? "₦128,400.00" : "₦••••••••"}
          </p>
          <p className="text-white/50 text-sm mb-8">Safe Haven · via Shimi · 8098765432</p>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/15 border border-white/20 hover:bg-white/25 transition-all">
              <Plus className="w-4 h-4" /> Top Up
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/15 border border-white/20 hover:bg-white/25 transition-all">
              <Send className="w-4 h-4" /> Transfer
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/15 border border-white/20 hover:bg-white/25 transition-all">
              <Download className="w-4 h-4" /> Statement
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #FCCC03, transparent)", transform: "translate(30%, -30%)" }} />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Received", value: "₦70,000", icon: ArrowDownLeft, color: "text-green-600", bg: "bg-green-50" },
          { label: "Total Spent", value: "₦10,000", icon: ArrowUpRight, color: "text-red-500", bg: "bg-red-50" },
          { label: "This Month", value: "₦7,300", icon: RefreshCw, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Savings Locked", value: "₦6,200", icon: ArrowUpRight, color: "text-blue-600", bg: "bg-blue-50" },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="bg-white rounded-2xl p-5 border border-border animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${item.bg}`}>
                <Icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <p className="text-xs font-medium text-muted-foreground mb-1">{item.label}</p>
              <p className="text-lg font-black tracking-tight text-foreground">{item.value}</p>
            </div>
          )
        })}
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden animate-fade-in-up delay-200">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-base font-bold text-foreground">Transaction History</h2>
          <button className="text-xs font-semibold px-4 py-2 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors flex items-center gap-2">
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>

        <div className="divide-y divide-border">
          {transactions.map((tx, idx) => {
            const cat = categoryColors[tx.category] || { bg: "#f3f4f6", text: "#6b7280" }
            return (
              <div key={idx} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/40 transition-colors">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tx.type === "credit" ? "bg-green-100" : "bg-red-50"}`}
                >
                  {tx.type === "credit" ? (
                    <ArrowDownLeft className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{tx.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{tx.sub}</p>
                </div>
                <span
                  className="hidden sm:inline-flex text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                  style={{ background: cat.bg, color: cat.text }}
                >
                  {tx.category}
                </span>
                <div className="text-right shrink-0">
                  <p className={`text-sm font-bold ${tx.type === "credit" ? "text-green-600" : "text-red-500"}`}>
                    {tx.amount}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{tx.date}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardShell>
  )
}
