"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { Bell, Shield, Heart, Wifi, Check, Trash2, AlertCircle, CheckCircle } from "lucide-react"

const notifications = [
  {
    id: 1,
    icon: AlertCircle,
    iconBg: "#fef3c7",
    iconColor: "#d97706",
    title: "Plan Renewal Reminder",
    message: "Your EVAS Family Plus plan renews in 5 days. Ensure your wallet is topped up.",
    time: "2 hours ago",
    read: false,
    tag: "Health",
  },
  {
    id: 2,
    icon: CheckCircle,
    iconBg: "#dcfce7",
    iconColor: "#16a34a",
    title: "Wallet Funded Successfully",
    message: "₦50,000 has been credited to your EVAS wallet from Safe Haven Bank.",
    time: "Yesterday",
    read: false,
    tag: "Wallet",
  },
  {
    id: 3,
    icon: Wifi,
    iconBg: "#ffedd5",
    iconColor: "#ea580c",
    title: "Data Purchase Successful",
    message: "MTN 5GB data bundle sent to 08031234567. Valid for 7 days.",
    time: "Jul 25, 2026",
    read: true,
    tag: "Data",
  },
  {
    id: 4,
    icon: Shield,
    iconBg: "#fee2e2",
    iconColor: "#dc2626",
    title: "New Security Login",
    message: "A new login was detected from Lagos, Nigeria. If this wasn't you, contact support.",
    time: "Jul 24, 2026",
    read: true,
    tag: "Security",
  },
  {
    id: 5,
    icon: Heart,
    iconBg: "#fce7f3",
    iconColor: "#be185d",
    title: "Health Plan Activated",
    message: "Your EVAS Family Plus HMO plan is now active. You have coverage for 4 dependants.",
    time: "Jul 20, 2026",
    read: true,
    tag: "Health",
  },
]

export default function NotificationsPage() {
  return (
    <DashboardShell title="Notifications">
      <div className="max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in-up">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">Notifications</h1>
            <p className="text-muted-foreground text-sm mt-1">
              You have <strong className="text-foreground">2 unread</strong> notifications
            </p>
          </div>
          <button className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors">
            <Check className="w-3.5 h-3.5" />
            Mark all read
          </button>
        </div>

        {/* Notifications list */}
        <div className="space-y-3 animate-fade-in-up delay-75">
          {notifications.map((notif) => {
            const Icon = notif.icon
            return (
              <div
                key={notif.id}
                className={`bg-white rounded-2xl p-5 border flex items-start gap-4 transition-all hover:shadow-sm group ${
                  !notif.read ? "border-primary/20" : "border-border"
                }`}
              >
                {!notif.read && (
                  <div className="absolute mt-2 w-2 h-2 rounded-full bg-primary" style={{ marginLeft: "-1rem" }} />
                )}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: notif.iconBg }}
                >
                  <Icon className="w-5 h-5" style={{ color: notif.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-bold ${!notif.read ? "text-foreground" : "text-foreground/80"}`}>
                        {notif.title}
                      </p>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      )}
                    </div>
                    <button className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{notif.message}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {notif.tag}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardShell>
  )
}
