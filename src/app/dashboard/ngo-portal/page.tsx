"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  DollarSign,
  Briefcase,
  FileText,
  Upload,
  Plus,
  Download,
  Calendar
} from "lucide-react"

export default function NGOPortalPage() {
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
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Education for All Foundation - NGO Portal</h1>
          <p className="text-sm text-muted-foreground">Manage beneficiaries and track contributions</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Beneficiaries</p>
              <p className="text-[#1B4D3E] font-medium text-lg">458</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 12 new this month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Contributions</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦12.4M</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ This year</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <DollarSign className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Active Projects</p>
              <p className="text-[#1B4D3E] font-medium text-lg">23</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Briefcase className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">This Month</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦1.2M</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <DollarSign className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Projects Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Project 1 */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Project: Lagos Education Initiative</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Enrolled Students</span>
                <span className="font-medium text-[#1B4D3E]">150</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Target</span>
                <span className="font-medium text-[#1B4D3E]">200</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFD700] w-[75%] rounded-full" />
              </div>
              <div className="flex justify-between text-xs items-center pt-2">
                <span className="text-gray-500">Budget Utilized</span>
                <span className="font-semibold text-[#1B4D3E]">₦4.5M / ₦6M</span>
              </div>
            </div>
          </Card>

          {/* Project 2 */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Project: Abuja Health Coverage</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Enrolled Families</span>
                <span className="font-medium text-[#1B4D3E]">89</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Target</span>
                <span className="font-medium text-[#1B4D3E]">100</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#1B4D3E] w-[89%] rounded-full" />
              </div>
              <div className="flex justify-between text-xs items-center pt-2">
                <span className="text-gray-500">Budget Utilized</span>
                <span className="font-semibold text-[#1B4D3E]">₦2.8M / ₦3.5M</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Beneficiary List */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">Beneficiary List</h2>
            <div className="flex gap-2">
              <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-8 text-xs gap-2">
                <Upload className="w-3.5 h-3.5" />
                Bulk Upload
              </Button>
              <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] h-8 text-xs gap-2">
                <Plus className="w-3.5 h-3.5" />
                Add Beneficiary
              </Button>
            </div>
          </div>

          <Card className="border-none shadow-sm overflow-hidden text-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">NIN</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Name</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Project</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Plan Type</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Monthly Payment</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Total Paid</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Status</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">12345678901</td>
                    <td className="py-3 px-4 text-gray-900">Amina Ibrahim</td>
                    <td className="py-3 px-4 text-gray-600">Lagos Education</td>
                    <td className="py-3 px-4 text-gray-600">Education Savings</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦5,000</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦45,000</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-[#1B4D3E] text-[#1B4D3E]">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">98765432109</td>
                    <td className="py-3 px-4 text-gray-900">Chidi Okafor</td>
                    <td className="py-3 px-4 text-gray-600">Abuja Health</td>
                    <td className="py-3 px-4 text-gray-600">Family HMO</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦2,500</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦27,500</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-[#1B4D3E] text-[#1B4D3E]">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">55512345678</td>
                    <td className="py-3 px-4 text-gray-900">Fatima Yusuf</td>
                    <td className="py-3 px-4 text-gray-600">Lagos Education</td>
                    <td className="py-3 px-4 text-gray-600">Education Savings</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦5,000</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦40,000</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-[#1B4D3E] text-[#1B4D3E]">
                        View
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Upcoming Payments */}
          <Card className="p-6 border-none shadow-sm h-full">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Upcoming Payments</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-start pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">November 2025 Batch</h4>
                  <p className="text-xs text-gray-500 mt-1">156 beneficiaries</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1B4D3E] text-sm">₦780,000</p>
                  <p className="text-xs text-gray-500 mt-1">Due: Nov 25</p>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">December 2025 Batch</h4>
                  <p className="text-xs text-gray-500 mt-1">156 beneficiaries</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1B4D3E] text-sm">₦780,000</p>
                  <p className="text-xs text-gray-500 mt-1">Due: Dec 25</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Reports & Export */}
          <Card className="p-6 border-[#1B4D3E] border shadow-sm h-full">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Reports & Export</h3>
            <p className="text-xs text-gray-500 mb-6">
              Download detailed reports of contributions, beneficiary progress, and financial summaries.
            </p>
            <div className="space-y-3">
              <Button className="w-full bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] text-xs font-medium">
                <Download className="w-3.5 h-3.5 mr-2" />
                Export Excel Report
              </Button>
              <Button variant="outline" className="w-full text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 text-xs">
                <FileText className="w-3.5 h-3.5 mr-2" />
                Export PDF Summary
              </Button>
              <Button variant="outline" className="w-full text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 text-xs">
                Generate Monthly Statement
              </Button>
            </div>
          </Card>
        </div>

      </main>

      <DashboardFooter />
    </div>
  )
}
