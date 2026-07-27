"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { useState } from "react"
import { Phone, Clock, ChevronRight } from "lucide-react"

const networks = [
  { id: "mtn", name: "MTN", color: "#FCCC03", textColor: "#0a2e1a", logo: "MTN" },
  { id: "airtel", name: "Airtel", color: "#dc2626", textColor: "white", logo: "AIR" },
  { id: "glo", name: "Glo", color: "#16a34a", textColor: "white", logo: "GLO" },
  { id: "9mobile", name: "9Mobile", color: "#0d5e36", textColor: "white", logo: "9MB" },
]

const presets = ["₦50", "₦100", "₦200", "₦500", "₦1,000", "₦2,000"]

const recentTransactions = [
  { network: "MTN", phone: "08031234567", amount: "₦500", date: "Jul 27, 2026" },
  { network: "Airtel", phone: "09012345678", amount: "₦200", date: "Jul 20, 2026" },
  { network: "Glo", phone: "08181234567", amount: "₦1,000", date: "Jul 15, 2026" },
]

export default function BuyAirtimePage() {
  const [selectedNetwork, setSelectedNetwork] = useState("mtn")
  const [phone, setPhone] = useState("")
  const [amount, setAmount] = useState("")

  return (
    <DashboardShell title="Buy Airtime">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Buy Airtime</h1>
        <p className="text-muted-foreground text-sm mt-1">Top up any phone number instantly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form */}
        <div className="lg:col-span-2 space-y-5">
          {/* Network selection */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-75">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center text-white" style={{ background: "var(--primary)" }}>1</span>
              Select Network
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {networks.map((net) => (
                <button
                  key={net.id}
                  onClick={() => setSelectedNetwork(net.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    selectedNetwork === net.id ? "border-primary shadow-sm" : "border-border hover:border-muted-foreground/30"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black" style={{ background: net.color, color: net.textColor }}>
                    {net.logo}
                  </div>
                  <span className="text-xs text-foreground font-medium">{net.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Phone number */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-100">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center text-white" style={{ background: "var(--primary)" }}>2</span>
              Phone Number
            </h3>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="tel"
                placeholder="+234 800 000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-xs text-muted-foreground">Saved:</span>
              {["08031234567", "09012345678"].map((num) => (
                <button key={num} onClick={() => setPhone(num)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition-colors">
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-150">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center text-white" style={{ background: "var(--primary)" }}>3</span>
              Enter Amount
            </h3>
            <div className="relative mb-4">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">₦</span>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-border bg-background text-sm font-bold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  onClick={() => setAmount(p.replace("₦", "").replace(",", ""))}
                  className={`py-2 rounded-xl text-sm font-semibold border transition-all ${
                    amount === p.replace("₦", "").replace(",", "")
                      ? "border-primary bg-secondary text-primary"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Buy button */}
          <button
            className="w-full py-4 rounded-2xl text-base font-bold text-white transition-all hover:opacity-90 hover:shadow-lg flex items-center justify-center gap-2 animate-fade-in-up delay-200"
            style={{ background: phone && amount ? "var(--primary)" : "var(--muted-foreground)" }}
          >
            <Phone className="w-5 h-5" />
            Buy Airtime
          </button>
        </div>

        {/* Right panel */}
        <div className="space-y-5">
          {/* Summary */}
          {(phone || amount) && (
            <div className="bg-white rounded-2xl p-5 border border-border animate-scale-in">
              <h3 className="text-sm font-bold text-foreground mb-4">Purchase Summary</h3>
              <div className="space-y-3">
                {[
                  { label: "Network", value: networks.find(n => n.id === selectedNetwork)?.name },
                  { label: "Phone", value: phone || "—" },
                  { label: "Amount", value: amount ? `₦${amount}` : "—" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-semibold text-foreground">{item.value}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-3 flex justify-between text-sm">
                  <span className="text-muted-foreground">You pay</span>
                  <span className="font-black text-foreground">{amount ? `₦${amount}` : "—"}</span>
                </div>
              </div>
            </div>
          )}

          {/* Recent */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-200">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" /> Recent Transactions
            </h3>
            <div className="space-y-3">
              {recentTransactions.map((t, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/40 hover:bg-muted transition-colors cursor-pointer group">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.network} • {t.phone}</p>
                    <p className="text-xs text-muted-foreground">{t.date}</p>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{t.amount}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Balance */}
          <div className="rounded-2xl p-5" style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Wallet Balance</p>
            <p className="text-2xl font-black text-foreground">₦128,400</p>
            <p className="text-xs text-muted-foreground mt-1">Sufficient for purchase</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
