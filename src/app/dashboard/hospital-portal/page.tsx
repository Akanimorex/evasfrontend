"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Clock,
  CheckCircle2,
  DollarSign,
  Search,
  Filter,
  MoreHorizontal,
  FileText,
  Key
} from "lucide-react"
import Link from "next/link"

export default function HospitalPortalPage() {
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
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Lagos General Hospital Portal</h1>
          <p className="text-sm text-muted-foreground">Manage patient verification and claims</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Patients Today</p>
              <p className="text-[#1B4D3E] font-medium text-lg">47</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 12% vs yesterday</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Pending Claims</p>
              <p className="text-[#1B4D3E] font-medium text-lg">23</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <Clock className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Approved Claims</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦450,000</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ This month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Payment Due</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦125,000</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <DollarSign className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Patient Verification */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">Patient Verification</h2>
          <Card className="p-6 border-none shadow-sm">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search by Phone Number or NIN..." 
                  className="pl-9 bg-gray-50 border-gray-200"
                />
              </div>
              <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E]">
                Verify Patient
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Patient Name</p>
                <p className="text-sm font-medium text-gray-900">-</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">HMO Provider</p>
                <p className="text-sm font-medium text-gray-900">-</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Coverage Status</p>
                <p className="text-sm font-medium text-gray-900">-</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Claims */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">Recent Claims</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs gap-2">
                <Filter className="w-3.5 h-3.5" />
                Filter
              </Button>
              <Button size="sm" className="h-8 text-xs bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E]">
                File New Claim
              </Button>
            </div>
          </div>

          <Card className="border-none shadow-sm overflow-hidden text-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Claim ID</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Patient Name</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Service</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Amount</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Date</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Status</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">CLM-2025-001</td>
                    <td className="py-3 px-4 text-gray-900">Adewale Johnson</td>
                    <td className="py-3 px-4 text-gray-600">General Consultation</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦5,000</td>
                    <td className="py-3 px-4 text-gray-600">Nov 4, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#FFD700] text-[#1B4D3E] hover:bg-[#FFD700] text-[10px] rounded-full px-2">Processing</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Link href="/dashboard/hmo-portal">
                        <Button variant="outline" size="icon" className="h-7 w-10 text-xs rounded-full border-gray-300 text-gray-500">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">CLM-2025-002</td>
                    <td className="py-3 px-4 text-gray-900">Folake Adebayo</td>
                    <td className="py-3 px-4 text-gray-600">Laboratory Tests</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦12,500</td>
                    <td className="py-3 px-4 text-gray-600">Nov 3, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Approved</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Link href="/dashboard/hmo-portal">
                        <Button variant="outline" size="icon" className="h-7 w-10 text-xs rounded-full border-gray-300 text-gray-500">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">CLM-2025-003</td>
                    <td className="py-3 px-4 text-gray-900">Chidi Okafor</td>
                    <td className="py-3 px-4 text-gray-600">Medications</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦8,200</td>
                    <td className="py-3 px-4 text-gray-600">Nov 3, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#3B82F6] text-white hover:bg-[#3B82F6] text-[10px] rounded-full px-2">Submitted</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Link href="/dashboard/hmo-portal">
                        <Button variant="outline" size="icon" className="h-7 w-10 text-xs rounded-full border-gray-300 text-gray-500">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Claim Tracking */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">Claim Tracking</h2>
          
          <div className="grid gap-4">
            {/* Tracking Item 1 */}
            <Card className="p-6 border-none shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Claim #CLM-2025-001</h3>
                  <p className="text-[#1B4D3E] font-bold text-sm">₦5,000</p>
                </div>
                <Badge className="bg-[#FFD700] text-[#1B4D3E] hover:bg-[#FFD700] text-[10px] rounded-full px-2 font-normal">
                  <Clock className="w-3 h-3 mr-1" />
                  Processing
                </Badge>
              </div>

              <div className="relative flex items-center justify-between text-xs">
                 {/* Progress Line Background */}
                <div className="absolute left-0 right-0 top-3 h-[2px] bg-gray-200 -z-10" />
                 {/* Progress Line Active */}
                <div className="absolute left-0 right-1/2 top-3 h-[2px] bg-[#1B4D3E] -z-10" />

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1B4D3E] border-2 border-white flex items-center justify-center text-white">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1B4D3E] font-medium">Submitted</span>
                  <span className="text-gray-400 text-[10px]">Nov 4, 2025</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1B4D3E] border-2 border-white flex items-center justify-center text-white">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1B4D3E] font-medium">Processing</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                  </div>
                  <span className="text-gray-400">Approved</span>
                </div>
              </div>
            </Card>

            {/* Tracking Item 2 */}
            <Card className="p-6 border-none shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Claim #CLM-2025-002</h3>
                  <p className="text-[#1B4D3E] font-bold text-sm">₦12,500</p>
                </div>
                <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2 font-normal">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Approved
                </Badge>
              </div>

              <div className="relative flex items-center justify-between text-xs">
                 {/* Progress Line Background */}
                <div className="absolute left-0 right-0 top-3 h-[2px] bg-gray-200 -z-10" />
                 {/* Progress Line Active */}
                <div className="absolute left-0 right-0 top-3 h-[2px] bg-[#1B4D3E] -z-10" />

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1B4D3E] border-2 border-white flex items-center justify-center text-white">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1B4D3E] font-medium">Submitted</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1B4D3E] border-2 border-white flex items-center justify-center text-white">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1B4D3E] font-medium">Processing</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1B4D3E] border-2 border-white flex items-center justify-center text-white">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1B4D3E] font-medium">Approved</span>
                  <span className="text-gray-400 text-[10px]">Nov 3, 2025</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* System Integration */}
        <Card className="p-8 border-[#1B4D3E] border shadow-sm bg-white">
          <h3 className="font-semibold text-gray-900 mb-2">System Integration</h3>
          <p className="text-sm text-gray-500 mb-6 max-w-2xl">
            Connect your Hospital Management System (HMS) to EVAS for seamless patient verification and claims processing.
          </p>
          <div className="flex gap-4">
            <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] font-medium">
              View API Documentation
            </Button>
            <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5">
              <Key className="w-4 h-4 mr-2" />
              Generate API Key
            </Button>
          </div>
        </Card>
      </main>

      <DashboardFooter />
    </div>
  )
}
