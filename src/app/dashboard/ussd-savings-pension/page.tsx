"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"
import { USSDSimulator } from "@/components/dashboard/ussd/ussd-simulator"

export default function USSDSavingsPensionPage() {
  const menuItems = [
    "1. Education Savings",
    "2. Micro Pension",
    "3. Check Balance",
    "4. Make Contribution",
    "0. Back"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <DashboardNav />

      {/* Demo Banner */}
      <div className="bg-[#FFC107] text-black font-medium">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center gap-2 text-sm justify-center md:justify-start">
            <span className="bg-[#1B4D3E] text-white text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider">
              DEMO
            </span>
            <span>
              This is a demonstration of the EVAS Platform. Use the dropdown above to explore different user types and features.
            </span>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
        
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-[#1B4D3E] mb-2">USSD Access</h1>
          <p className="text-gray-600">Dial *347*8277# to access EVAS services</p>
        </div>

        {/* Reusable USSD Simulator Component */}
        <USSDSimulator 
          headerText="EVAS USSD"
          welcomeText="Savings & Pension"
          menuItems={menuItems}
          footerCode="*347*8277#"
        />

        {/* Features List */}
        <Card className="max-w-md w-full p-6 border-none shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">USSD Features</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1B4D3E] mt-0.5 shrink-0" />
              <span>Works on all phones (no internet required)</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1B4D3E] mt-0.5 shrink-0" />
              <span>Quick access to health plans</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1B4D3E] mt-0.5 shrink-0" />
              <span>Renew subscriptions with airtime</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1B4D3E] mt-0.5 shrink-0" />
              <span>Check balances and make contributions</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1B4D3E] mt-0.5 shrink-0" />
              <span>Buy airtime, data, and cable TV</span>
            </li>
          </ul>
        </Card>

      </main>

      <DashboardFooter />
    </div>
  )
}
