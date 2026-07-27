"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ArrowRight, Phone, Lock } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [showPin, setShowPin] = useState(false)
  const [form, setForm] = useState({ phone: "", pin: "", remember: false })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
      {/* Left panel (desktop only) */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d5e36 0%, #07321c 100%)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm" style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}>EV</div>
          <span className="text-2xl font-black text-white">ev<span style={{ color: "var(--evas-gold-500)" }}>a</span>s</span>
        </div>

        {/* Quote */}
        <div>
          <blockquote className="text-white/90 text-2xl font-bold leading-snug mb-6">
            "Your health, education, and future — all managed in one trusted platform."
          </blockquote>
          <div className="flex gap-4">
            {["NHIA Registered", "PenCom Licensed", "256-bit Secure"].map((tag) => (
              <span key={tag} className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: "rgba(252,204,3,0.15)", color: "var(--evas-gold-500)", border: "1px solid rgba(252,204,3,0.2)" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #FCCC03, transparent)", transform: "translate(40%, -40%)" }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-[0.06] pointer-events-none"
          style={{ background: "white", transform: "translate(-30%, 30%)" }} />
      </div>

      {/* Right panel: form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm" style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}>EV</div>
            <span className="text-xl font-black" style={{ color: "var(--primary)" }}>ev<span style={{ color: "var(--accent)" }}>a</span>s</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your EVAS account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground" htmlFor="login-phone">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="login-phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* PIN */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-foreground" htmlFor="login-pin">PIN</label>
                <Link href="/auth/forgot-pin" className="text-xs font-medium hover:underline" style={{ color: "var(--primary)" }}>
                  Forgot PIN?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="login-pin"
                  type={showPin ? "text" : "password"}
                  placeholder="••••"
                  maxLength={4}
                  value={form.pin}
                  onChange={(e) => setForm({ ...form, pin: e.target.value })}
                  className="w-full pl-10 pr-12 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all tracking-widest"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="remember"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                className="w-4 h-4 rounded accent-primary"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">Remember this device</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:shadow-lg mt-2"
              style={{ background: "var(--primary)" }}
            >
              Sign In <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or access via</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <button className="w-full py-3.5 rounded-2xl text-sm font-semibold border border-border bg-white text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2">
            📱 USSD: *347*827*7#
          </button>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link href="/auth/signup" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
