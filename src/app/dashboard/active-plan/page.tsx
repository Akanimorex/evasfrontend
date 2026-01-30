"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Shield, 
  Users, 
  Building2, 
  FileText, 
  Plus, 
  Calendar, 
  RotateCcw,
  CheckCircle2,
  MapPin,
  Phone,
  Download
} from "lucide-react"
import Link from "next/link"

export default function ActivePlanPage() {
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

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2 text-[#0F172A]">
              Hi Tayo 👋
            </h1>
            <p className="text-muted-foreground text-sm mt-1">KYC Tier 3 Account</p>
          </div>
          <Badge className="bg-[#1B4D3E] hover:bg-[#153e31] text-white px-4 py-1.5 rounded-full font-normal">
            Tier 3 Verified
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Active Coverage</p>
              <p className="text-[#1B4D3E] font-medium text-lg">Family Plan</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Shield className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Dependants</p>
              <p className="text-[#1B4D3E] font-medium text-lg">3</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Service Centre</p>
              <p className="text-[#1B4D3E] font-medium text-lg">Lagos General</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Building2 className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Contributions</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦45,600</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <FileText className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* My Dependants */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">My Dependants</h2>
            <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-9 text-xs">
              <Plus className="w-4 h-4 mr-1" />
              Add Dependant
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Self */}
            <Card className="p-6 border-none shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B4D3E] flex items-center justify-center text-white text-sm font-medium">
                    TA
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A]">Tayo Adebayo</h3>
                    <p className="text-xs text-muted-foreground">Self</p>
                  </div>
                </div>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] px-2 h-5">Active</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Family HMO Plan</p>
                <div className="flex items-center text-xs text-gray-400 gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Renews: Nov 30, 2025</span>
                </div>
              </div>
            </Card>

            {/* Spouse */}
            <Card className="p-6 border-none shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B4D3E] flex items-center justify-center text-white text-sm font-medium">
                    FA
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A]">Folake Adebayo</h3>
                    <p className="text-xs text-muted-foreground">Spouse</p>
                  </div>
                </div>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] px-2 h-5">Active</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Family HMO Plan</p>
                <div className="flex items-center text-xs text-gray-400 gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Renews: Nov 30, 2025</span>
                </div>
              </div>
            </Card>

            {/* Child */}
            <Card className="p-6 border-none shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B4D3E] flex items-center justify-center text-white text-sm font-medium">
                    TA
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A]">Tunde Adebayo</h3>
                    <p className="text-xs text-muted-foreground">Child</p>
                  </div>
                </div>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] px-2 h-5">Active</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Family HMO Plan</p>
                <div className="flex items-center text-xs text-gray-400 gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Renews: Nov 30, 2025</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* My Service Centre */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">My Service Centre</h2>
            <Link href="/dashboard/hospital-portal">
              <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-9 text-xs">
                Change Hospital
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Hospital */}
            <Card className="p-6 border-none shadow-sm">
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white border rounded-xl flex items-center justify-center text-[#1B4D3E]">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] mb-1">Lagos General Hospital</h3>
                    <div className="flex items-center text-xs text-gray-500 mb-2 gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Marina, Lagos Island, Lagos</span>
                    </div>
                    <p className="text-xs text-[#1B4D3E] font-medium mb-1">2.5km</p>
                    <div className="flex items-center text-xs text-gray-500 gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>+234 803 123 4567</span>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] font-normal text-xs bg-transparent">
                  Secondary
                </Badge>
              </div>
            </Card>

            {/* Alternative Hospitals */}
            <Card className="p-6 border-none shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Nearby Alternative Hospitals</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">St. Nicholas Hospital</p>
                    <p className="text-xs text-gray-500">3.1km away</p>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-gray-300 text-gray-600">
                    Select
                  </Button>
                </div>
                <div className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Reddington Hospital</p>
                    <p className="text-xs text-gray-500">4.2km away</p>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-gray-300 text-gray-600">
                    Select
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">EKO Hospital</p>
                    <p className="text-xs text-gray-500">5.5km away</p>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-gray-300 text-gray-600">
                    Select
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Summary Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contribution Summary */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-500 mb-6">Contribution Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Monthly Premium:</span>
                <span className="text-sm font-bold text-[#1B4D3E] bg-[#1B4D3E]/10 px-2 py-0.5 rounded">₦2,500</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Total Paid (2025):</span>
                <span className="text-sm font-bold text-[#1B4D3E]">₦27,500</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Coverage Period:</span>
                <span className="text-sm font-medium text-gray-900">Jan - Nov 2025</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Benefits Used:</span>
                <span className="text-sm font-bold text-[#1B4D3E]">₦18,200</span>
              </div>
              
              <Button variant="outline" className="w-full mt-4 text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5">
                <Download className="w-4 h-4 mr-2" />
                Download Statement
              </Button>
            </div>
          </Card>

          {/* Coverage Details */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-500 mb-6">Coverage Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">General Consultation</span>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] font-normal px-3">Unlimited</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Medications</span>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] font-normal px-3">Covered</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Laboratory Tests</span>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] font-normal px-3">Covered</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Specialist Visits</span>
                <Badge className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] text-[10px] font-medium px-3">3 remaining</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Emergency Care</span>
                <Badge className="bg-[#1B4D3E] hover:bg-[#1B4D3E] text-[10px] font-normal px-3">24/7</Badge>
              </div>
            </div>
          </Card>
        </div>

      </main>

      <DashboardFooter />
    </div>
  )
}
