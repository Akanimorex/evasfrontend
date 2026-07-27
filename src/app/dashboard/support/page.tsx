"use client"

import { DashboardShell } from "@/components/layouts/dashboard-shell"
import { HelpCircle, MessageCircle, Phone, Mail, ChevronRight, Search, BookOpen } from "lucide-react"

const faqs = [
  {
    q: "How do I top up my wallet?",
    a: "You can top up via bank transfer, USSD, or through our web dashboard. Your Safe Haven account is linked automatically.",
  },
  {
    q: "What happens if my HMO plan expires?",
    a: "You'll lose access to healthcare coverage. We send reminders 14, 7, and 2 days before expiry. Renew anytime through the Health Plans page.",
  },
  {
    q: "Can I add dependants to my health plan?",
    a: "Yes. The Family and Premium HMO plans support up to 4 and 6 dependants respectively. Manage them from the Active Plan page.",
  },
  {
    q: "How do I withdraw from my retirement savings?",
    a: "Micro-pension withdrawals follow PenCom regulations. You can access up to 25% of voluntary contributions before retirement age.",
  },
  {
    q: "Is my data secure on EVAS?",
    a: "Yes. We use 256-bit AES encryption, secure NIN verification, and are licensed by NHIA and PenCom. Your data is never sold.",
  },
]

export default function SupportPage() {
  return (
    <DashboardShell title="Help & Support">
      <div className="max-w-3xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-black tracking-tight text-foreground">Help & Support</h1>
          <p className="text-muted-foreground text-sm mt-1">We're here to help. Find answers or contact us directly.</p>
        </div>

        {/* Search */}
        <div className="relative mb-8 animate-fade-in-up delay-75">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for help..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-border text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Contact options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            {
              icon: MessageCircle,
              title: "Live Chat",
              description: "Chat with a support agent",
              action: "Start Chat",
              color: "#dcfce7",
              iconColor: "#16a34a",
              available: true,
            },
            {
              icon: Phone,
              title: "Call Us",
              description: "0800 EVAS HELP (Mon–Fri)",
              action: "Call Now",
              color: "#dbeafe",
              iconColor: "#2563eb",
              available: true,
            },
            {
              icon: Mail,
              title: "Email",
              description: "support@evas.ng",
              action: "Send Email",
              color: "#ede9fe",
              iconColor: "#7c3aed",
              available: true,
            },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="bg-white rounded-2xl p-5 border border-border service-card animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: item.color }}>
                  <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground mb-4">{item.description}</p>
                <button
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: "var(--primary)" }}
                >
                  {item.action}
                </button>
              </div>
            )
          })}
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden mb-5 animate-fade-in-up delay-200">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
            <BookOpen className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-base font-bold text-foreground">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-border">
            {faqs.map((faq, i) => (
              <details key={i} className="group px-6 py-5 cursor-pointer">
                <summary className="flex items-center justify-between text-sm font-semibold text-foreground list-none">
                  {faq.q}
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Doctor chat link */}
        <a
          href="/dashboard/customer-support"
          className="flex items-center justify-between p-5 bg-white rounded-2xl border border-border hover:shadow-md transition-all animate-fade-in-up delay-300 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--success-bg)" }}>
              <HelpCircle className="w-5 h-5" style={{ color: "var(--success)" }} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Chat with a Doctor</p>
              <p className="text-xs text-muted-foreground">Available 24/7 for health emergencies</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
        </a>
      </div>
    </DashboardShell>
  )
}
