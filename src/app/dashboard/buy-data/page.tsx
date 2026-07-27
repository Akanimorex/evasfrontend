"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { useState } from "react"
import { Wifi, ChevronRight, Phone, Clock } from "lucide-react"

const networks = [
  { id: "mtn", name: "MTN", color: "#FCCC03", textColor: "#0a2e1a", logo: "MTN" },
  { id: "airtel", name: "Airtel", color: "#dc2626", textColor: "white", logo: "AIR" },
  { id: "glo", name: "Glo", color: "#16a34a", textColor: "white", logo: "GLO" },
  { id: "9mobile", name: "9Mobile", color: "#0d5e36", textColor: "white", logo: "9MB" },
]

const dataBundles = [
  { id: "1", size: "500MB", price: "₦200", validity: "1 Day", tag: null },
  { id: "2", size: "1GB", price: "₦350", validity: "1 Day", tag: null },
  { id: "3", size: "2GB", price: "₦600", validity: "2 Days", tag: null },
  { id: "4", size: "5GB", price: "₦1,500", validity: "7 Days", tag: "Popular" },
  { id: "5", size: "10GB", price: "₦2,500", validity: "30 Days", tag: "Best Value" },
  { id: "6", size: "25GB", price: "₦5,000", validity: "30 Days", tag: null },
]

const recentPurchases = [
  { network: "MTN", size: "5GB", phone: "08031234567", date: "Jul 25, 2026", amount: "₦1,500" },
  { network: "Airtel", size: "2GB", phone: "09012345678", date: "Jul 18, 2026", amount: "₦600" },
]

export default function BuyDataPage() {
  const [selectedNetwork, setSelectedNetwork] = useState("mtn")
  const [selectedBundle, setSelectedBundle] = useState<string | null>(null)
  const [phone, setPhone] = useState("")

  return (
    <DashboardShell title="Buy Data">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-black tracking-tight text-foreground">Buy Data</h1>
        <p className="text-muted-foreground text-sm mt-1">Purchase internet bundles for any network</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form */}
        <div className="lg:col-span-2 space-y-5">
          {/* Step 1: Network */}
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
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all font-semibold ${
                    selectedNetwork === net.id
                      ? "border-primary shadow-sm"
                      : "border-border hover:border-muted-foreground/30"
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: net.color, color: net.textColor }}
                  >
                    {net.logo}
                  </div>
                  <span className="text-xs text-foreground">{net.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Bundle */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-100">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center text-white" style={{ background: "var(--primary)" }}>2</span>
              Choose Bundle
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {dataBundles.map((bundle) => (
                <button
                  key={bundle.id}
                  onClick={() => setSelectedBundle(bundle.id)}
                  className={`relative flex flex-col p-4 rounded-xl border-2 text-left transition-all ${
                    selectedBundle === bundle.id
                      ? "border-primary bg-secondary/50"
                      : "border-border hover:border-muted-foreground/30"
                  }`}
                >
                  {bundle.tag && (
                    <span className="absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}>
                      {bundle.tag}
                    </span>
                  )}
                  <span className="text-lg font-black text-foreground">{bundle.size}</span>
                  <span className="text-xs text-muted-foreground mt-0.5">{bundle.validity}</span>
                  <span className="text-sm font-bold mt-2" style={{ color: "var(--primary)" }}>{bundle.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Phone */}
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-150">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center text-white" style={{ background: "var(--primary)" }}>3</span>
              Enter Phone Number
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
            <div className="flex items-center gap-2 mt-3">
              <button className="text-xs font-medium px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition-colors">
                My number
              </button>
              <button className="text-xs font-medium px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition-colors">
                08031234567
              </button>
            </div>
          </div>

          {/* Purchase button */}
          <button
            className="w-full py-4 rounded-2xl text-base font-bold text-white transition-all hover:opacity-90 hover:shadow-lg flex items-center justify-center gap-2 animate-fade-in-up delay-200"
            style={{ background: selectedBundle && phone ? "var(--primary)" : "var(--muted-foreground)" }}
          >
            <Wifi className="w-5 h-5" />
            Buy Data Bundle
          </button>
        </div>

        {/* Right panel: recent purchases */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-border animate-fade-in-up delay-200">
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              Recent Purchases
            </h3>
            <div className="space-y-3">
              {recentPurchases.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/40 hover:bg-muted transition-colors cursor-pointer group">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{p.network} {p.size}</p>
                    <p className="text-xs text-muted-foreground">{p.phone}</p>
                    <p className="text-xs text-muted-foreground">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">{p.amount}</p>
                    <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto mt-1 group-hover:text-foreground transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Balance reminder */}
          <div className="rounded-2xl p-5 animate-fade-in-up delay-300" style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Wallet Balance</p>
            <p className="text-2xl font-black text-foreground">₦128,400</p>
            <p className="text-xs text-muted-foreground mt-1">Sufficient for purchase</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
