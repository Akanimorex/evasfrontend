"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Heart,
  GraduationCap,
  Landmark,
  Wifi,
  Phone,
  Bell,
  User,
  Settings,
  HelpCircle,
  LogOut,
  X,
  Wallet,
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, group: "main" },
  { href: "/dashboard/wallet", label: "Wallet", icon: Wallet, group: "main" },
  { href: "/dashboard/health", label: "Health Plans", icon: Heart, group: "main" },
  { href: "/dashboard/education", label: "Education", icon: GraduationCap, group: "main" },
  { href: "/dashboard/retirement", label: "Retirement", icon: Landmark, group: "main" },
  { href: "/dashboard/buy-data", label: "Buy Data", icon: Wifi, group: "main" },
  { href: "/dashboard/buy-airtime", label: "Buy Airtime", icon: Phone, group: "main" },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell, group: "account" },
  { href: "/dashboard/profile", label: "Profile", icon: User, group: "account" },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, group: "account" },
  { href: "/dashboard/support", label: "Help & Support", icon: HelpCircle, group: "account" },
]

interface SidebarNavProps {
  isOpen?: boolean
  onClose?: () => void
}

export function SidebarNav({ isOpen = false, onClose }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0a2e1a] text-white flex flex-col transition-transform duration-300 ease-in-out custom-scrollbar overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="px-6 py-6 flex items-center justify-between border-b border-white/[0.07]">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shrink-0 transition-transform group-hover:scale-105"
              style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
            >
              EV
            </div>
            <div>
              <span className="text-white font-bold text-lg tracking-tight leading-none">
                ev<span style={{ color: "var(--evas-gold-500)" }}>a</span>s
              </span>
              <p className="text-[10px] text-white/40 font-medium tracking-wider uppercase mt-0.5">Platform</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden text-white/50 hover:text-white transition-colors p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 px-3 py-4 space-y-0.5">
          {/* Main */}
          <p className="text-[10px] uppercase tracking-widest text-white/30 font-semibold px-3 mb-2 mt-1">
            Main
          </p>
          {navItems.filter((i) => i.group === "main").map((item, idx) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? "bg-[#FCCC03]/15 text-[#FCCC03] font-semibold border-r-2 border-[#FCCC03]"
                    : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                }`}
                style={isActive ? { animationDelay: `${idx * 50}ms` } : {}}
              >
                <Icon className={`w-4.5 h-4.5 shrink-0 transition-colors ${isActive ? "text-[#FCCC03]" : "text-white/50 group-hover:text-white/80"}`} style={{ width: "18px", height: "18px" }} />
                <span>{item.label}</span>
                {item.label === "Notifications" && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-red-400 shrink-0" />
                )}
              </Link>
            )
          })}

          {/* Account */}
          <p className="text-[10px] uppercase tracking-widest text-white/30 font-semibold px-3 mb-2 mt-5">
            Account
          </p>
          {navItems.filter((i) => i.group === "account").map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-[#FCCC03]/15 text-[#FCCC03] font-semibold border-r-2 border-[#FCCC03]"
                    : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <Icon className={`w-4.5 h-4.5 shrink-0 transition-colors ${isActive ? "text-[#FCCC03]" : "text-white/50 group-hover:text-white/80"}`} style={{ width: "18px", height: "18px" }} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* User profile + logout */}
        <div className="p-4 border-t border-white/[0.07]">
          {/* User card */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] mb-2">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
              style={{ background: "linear-gradient(135deg, #0d5e36, #25a35a)", color: "white" }}
            >
              AO
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">Adewale Okafor</p>
              <p className="text-white/40 text-xs truncate">Informal Sector</p>
            </div>
          </div>

          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400/80 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 w-full"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>
    </>
  )
}
