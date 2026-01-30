import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Phone, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D7C3C] flex items-center justify-center p-4">
      <Card className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8 md:p-12">
        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            <span className="text-primary">ev</span>
            <span className="text-accent">a</span>
            <span className="text-primary">s</span>
          </h1>
        </div>

        {/* Welcome Text */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-primary mb-4">Welcome to EVAS Platform</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A unified digital gateway for Nigerians to access Health Insurance, HMOs, Education Savings, and Pension
            Plans using airtime, data, or direct payments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {/* Health Coverage */}
          <div className="bg-secondary/30 rounded-2xl p-6 flex flex-col items-start">
            <div className="bg-primary/10 rounded-full p-3 mb-3">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Health Coverage</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Access quality healthcare through affordable HMO plans
            </p>
          </div>

          {/* Education & Pension */}
          <div className="bg-secondary/30 rounded-2xl p-6 flex flex-col items-start">
            <div className="bg-accent/20 rounded-full p-3 mb-3">
              <Shield className="w-6 h-6 text-[#FCCC03]" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Education & Pension</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Save for the future with flexible micro-pension plans
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3">
          <Button
            asChild
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 rounded-xl text-base"
          >
            <Link href="/auth/signup">Get Started Online</Link>
          </Button>

          <Button
            variant="outline"
            className="w-full border-2 border-border hover:bg-secondary/50 py-6 rounded-xl text-base font-medium bg-transparent"
          >
            <Phone className="w-5 h-5 mr-2" />
            Dial *347*827*7# (USSD)
          </Button>

          <Button
            variant="outline"
            className="w-full border-2 border-border hover:bg-secondary/50 py-6 rounded-xl text-base font-medium bg-transparent"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat on WhatsApp
          </Button>
        </div>
      </Card>
    </main>
  )
}
