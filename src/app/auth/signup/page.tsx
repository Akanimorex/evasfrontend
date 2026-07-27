"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ArrowRight, Phone, CreditCard, ChevronDown } from "lucide-react"
import { useRouter } from "next/navigation"

const steps = [
  { id: 1, label: "Your Details" },
  { id: 2, label: "Create PIN" },
  { id: 3, label: "Verify" },
]

export default function SignupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [showPin, setShowPin] = useState(false)
  const [showConfirmPin, setShowConfirmPin] = useState(false)
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    nin: "",
    dob: "",
    pin: "",
    confirmPin: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      router.push("/auth/verification")
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
      {/* Left branding panel */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d5e36 0%, #07321c 100%)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm" style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}>EV</div>
          <span className="text-2xl font-black text-white">ev<span style={{ color: "var(--evas-gold-500)" }}>a</span>s</span>
        </div>

        <div>
          <h2 className="text-white text-2xl font-bold mb-6 leading-snug">
            Join millions of Nigerians managing their services on EVAS
          </h2>
          <ul className="space-y-4">
            {["Free registration in under 3 minutes", "Access health, education & pension instantly", "Secure with 256-bit encryption", "NHIA & PenCom licensed platform"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-green-300 text-xs">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #FCCC03, transparent)", transform: "translate(40%, -40%)" }} />
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm" style={{ background: "var(--evas-gold-500)", color: "#0a2e1a" }}>EV</div>
            <span className="text-xl font-black" style={{ color: "var(--primary)" }}>ev<span style={{ color: "var(--accent)" }}>a</span>s</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-foreground mb-2">Create account</h1>
          <p className="text-muted-foreground mb-6">Set up your EVAS account in minutes</p>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                  step > s.id ? "text-white" : step === s.id ? "text-white" : "text-muted-foreground bg-muted"
                }`} style={step >= s.id ? { background: "var(--primary)" } : {}}>
                  {step > s.id ? "✓" : s.id}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${step === s.id ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 rounded-full ${step > s.id ? "bg-primary" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: "firstName", label: "First Name", placeholder: "Adewale" },
                    { id: "lastName", label: "Last Name", placeholder: "Okafor" },
                  ].map((f) => (
                    <div key={f.id} className="space-y-1.5">
                      <label className="text-sm font-semibold text-foreground" htmlFor={f.id}>{f.label}</label>
                      <input
                        id={f.id}
                        type="text"
                        placeholder={f.placeholder}
                        value={form[f.id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="signup-phone">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      id="signup-phone"
                      type="tel"
                      placeholder="+234 800 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="signup-email">Email (optional)</label>
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="adewale@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="nin">NIN (National Identity Number)</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      id="nin"
                      type="text"
                      placeholder="Enter your 11-digit NIN"
                      maxLength={11}
                      value={form.nin}
                      onChange={(e) => setForm({ ...form, nin: e.target.value })}
                      className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Used for identity verification only</p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="pin">Create 4-digit PIN</label>
                  <div className="relative">
                    <input
                      id="pin"
                      type={showPin ? "text" : "password"}
                      placeholder="••••"
                      maxLength={4}
                      value={form.pin}
                      onChange={(e) => setForm({ ...form, pin: e.target.value })}
                      className="w-full pr-12 px-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all tracking-widest text-center text-xl"
                    />
                    <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="confirmPin">Confirm PIN</label>
                  <div className="relative">
                    <input
                      id="confirmPin"
                      type={showConfirmPin ? "text" : "password"}
                      placeholder="••••"
                      maxLength={4}
                      value={form.confirmPin}
                      onChange={(e) => setForm({ ...form, confirmPin: e.target.value })}
                      className="w-full pr-12 px-4 py-3.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all tracking-widest text-center text-xl"
                    />
                    <button type="button" onClick={() => setShowConfirmPin(!showConfirmPin)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showConfirmPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {form.pin && form.confirmPin && form.pin !== form.confirmPin && (
                  <p className="text-xs text-destructive">PINs do not match</p>
                )}
                <div className="p-4 rounded-xl bg-muted/60 text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold text-foreground">PIN Security Tips:</p>
                  <p>• Do not use your date of birth</p>
                  <p>• Never share your PIN with anyone</p>
                  <p>• Avoid sequential numbers (1234)</p>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📲</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Verify your number</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  We sent a 6-digit OTP to <strong>{form.phone || "+234 800 000 0000"}</strong>
                </p>
                <div className="flex gap-2 justify-center mb-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      className="w-11 h-11 rounded-xl border-2 border-border text-center text-lg font-bold focus:outline-none focus:border-primary transition-all"
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Didn't receive it?{" "}
                  <button type="button" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
                    Resend OTP
                  </button>
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:shadow-lg"
              style={{ background: "var(--primary)" }}
            >
              {step === 3 ? "Verify & Create Account" : "Continue"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="w-full mt-3 py-3 rounded-2xl text-sm font-semibold text-muted-foreground hover:bg-muted transition-colors"
            >
              ← Back
            </button>
          )}

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
