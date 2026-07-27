import Link from "next/link"
import { Shield, GraduationCap, Landmark, Wifi, Phone, ChevronRight, ArrowRight, Check } from "lucide-react"

const services = [
  {
    icon: Shield,
    title: "Health Insurance",
    description: "Affordable HMO plans for you and your family — from ₦85/month",
    color: "#dcfce7",
    iconColor: "#16a34a",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Scholarships, grants, and education savings to secure your child's future",
    color: "#dbeafe",
    iconColor: "#2563eb",
  },
  {
    icon: Landmark,
    title: "Retirement",
    description: "Micro-pension plans and RSA management for every Nigerian worker",
    color: "#ede9fe",
    iconColor: "#7c3aed",
  },
  {
    icon: Wifi,
    title: "Buy Data",
    description: "Stay connected with affordable internet bundles on all networks",
    color: "#ffedd5",
    iconColor: "#ea580c",
  },
  {
    icon: Phone,
    title: "Buy Airtime",
    description: "Instant airtime top-up for MTN, Airtel, Glo, and 9Mobile",
    color: "#fef9c3",
    iconColor: "#ca8a04",
  },
]

const features = [
  "NHIA & PenCom Registered",
  "Bank-grade 256-bit encryption",
  "USSD access for everyone",
  "Zero hidden charges",
]

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* ── Top Navigation ─────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0"
              style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
            >
              EV
            </div>
            <span className="text-xl font-bold tracking-tight" style={{ color: "var(--primary)" }}>
              ev<span style={{ color: "var(--accent)" }}>a</span>s
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="hidden sm:inline-flex text-sm font-medium px-4 py-2 rounded-xl text-foreground hover:bg-muted transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all hover:opacity-90 hover:shadow-md"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(13,94,54,0.05) 0%, transparent 60%)",
          }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #0d5e36, transparent)", transform: "translate(30%, -30%)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 animate-fade-in"
            style={{ background: "var(--secondary)", color: "var(--primary)", border: "1px solid rgba(13,94,54,0.15)" }}
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Nigeria's #1 Citizen Services Platform
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08] mb-6 animate-fade-in-up"
            style={{ color: "var(--foreground)" }}
          >
            All your essential<br />
            services,{" "}
            <span
              className="relative inline-block"
              style={{ color: "var(--primary)" }}
            >
              one platform
              <span
                className="absolute -bottom-1 left-0 w-full h-1 rounded-full"
                style={{ background: "var(--accent)" }}
              />
            </span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed animate-fade-in-up delay-100">
            Manage your health insurance, education savings, pension, airtime, and data — all in one
            place. Designed for every Nigerian, accessible to all.
          </p>

          <div className="flex flex-wrap gap-4 mb-10 animate-fade-in-up delay-150">
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 text-base font-bold px-8 py-4 rounded-2xl transition-all hover:opacity-90 hover:shadow-xl hover:-translate-y-0.5"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Create Free Account
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 text-base font-semibold px-8 py-4 rounded-2xl border-2 transition-all hover:bg-muted"
              style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
            >
              Sign In
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 animate-fade-in delay-300">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "var(--success-bg)" }}
                >
                  <Check className="w-3 h-3" style={{ color: "var(--success)" }} />
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Access ────────────────────────────────── */}
      <section className="py-8 border-y border-border bg-white/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-3 justify-center text-sm font-medium">
            {["*347*827*7#", "WhatsApp", "Mobile App (Soon)"].map((item, i) => (
              <div key={item} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-border text-muted-foreground">
                <span>{i === 0 ? "📱" : i === 1 ? "💬" : "📲"}</span>
                <span>Access via {item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4" style={{ color: "var(--foreground)" }}>
              Everything you need, in one place
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A suite of essential citizen services crafted for Nigerians
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="service-card bg-white rounded-2xl p-7 border border-border group cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                    style={{ background: service.color }}
                  >
                    <Icon className="w-6 h-6" style={{ color: service.iconColor }} />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--primary)" }}>
                    Learn more <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              )
            })}

            {/* CTA card */}
            <div
              className="service-card rounded-2xl p-7 flex flex-col justify-between col-span-1 sm:col-span-2 lg:col-span-1"
              style={{ background: "linear-gradient(135deg, #0d5e36 0%, #0a4a2a 100%)" }}
            >
              <div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(252,204,3,0.15)" }}
                >
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Get started in minutes</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Register with your phone number and NIN. No paperwork, no queues.
                </p>
              </div>
              <Link
                href="/auth/signup"
                className="mt-8 inline-flex items-center justify-center gap-2 font-bold py-3 px-6 rounded-xl transition-all hover:opacity-90"
                style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
              >
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer style={{ background: "var(--sidebar)" }} className="text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
                  style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}
                >
                  EV
                </div>
                <span className="text-xl font-bold">
                  ev<span style={{ color: "var(--evas-gold-500)" }}>a</span>s
                </span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                A unified digital gateway for health insurance, education savings, and pension services.
              </p>
              <p className="text-xs text-white/30 mt-4">Registered by NHIA & PenCom</p>
            </div>

            {[
              {
                title: "Services",
                links: ["Health Insurance", "Education Savings", "Micro Pension", "Airtime & Data"],
              },
              {
                title: "Support",
                links: ["Help Center", "Contact Us", "FAQs", "Consumer Protection"],
              },
              {
                title: "Access",
                links: ["Web Dashboard", "Mobile App", "USSD: *347*8277#", "WhatsApp"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wider uppercase">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© 2025 EVAS Platform. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
