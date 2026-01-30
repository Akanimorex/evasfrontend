"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Building2,
  FileText,
  TrendingUp,
  Search,
  Download,
  Filter,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const enrollmentData = [
  { name: 'Jan', value: 900 },
  { name: 'Jul', value: 1300 },
  { name: 'Aug', value: 1700 },
  { name: 'Sep', value: 1900 },
  { name: 'Oct', value: 2500 },
  { name: 'Nov', value: 3100 },
]

const categoryData = [
  { name: 'Consultation', value: 40, color: '#1B4D3E' },
  { name: 'Medications', value: 30, color: '#FFD700' },
  { name: 'Emergency', value: 15, color: '#15803d' },
  { name: 'Laboratory', value: 15, color: '#00C49F' },
]

export default function HMOPortalPage() {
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
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Hygeia HMO - Provider Portal</h1>
          <p className="text-sm text-muted-foreground">Manage subscribers, hospitals, and claims</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Subscribers</p>
              <p className="text-[#1B4D3E] font-medium text-lg">3,245</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 10% vs last month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Active Hospitals</p>
              <p className="text-[#1B4D3E] font-medium text-lg">47</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <Building2 className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Pending Claims</p>
              <p className="text-[#1B4D3E] font-medium text-lg">156</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <FileText className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Monthly Claims</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦5.2M</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 12% vs last month</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <TrendingUp className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Enrollment Growth */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Enrollment Growth</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#1B4D3E" 
                    strokeWidth={2} 
                    dot={{ fill: '#1B4D3E', r: 3 }} 
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Claims by Category */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Claims by Category</h3>
            <div className="h-[250px] w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Labels (simplified overlay for demonstration) */}
              <div className="absolute top-10 right-10 text-[10px] text-[#1B4D3E]">Consultation 40%</div>
              <div className="absolute bottom-10 left-10 text-[10px] text-[#FFD700]">Medications 30%</div>
              <div className="absolute bottom-20 right-5 text-[10px] text-[#15803d]">Emergency 15%</div>
              <div className="absolute top-20 left-10 text-[10px] text-[#00C49F]">Laboratory 15%</div>
            </div>
          </Card>
        </div>

        {/* Subscriber Management */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">Subscriber Management</h2>
            <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] text-xs h-8">
              Enroll New Subscriber
            </Button>
          </div>

          <Card className="border-none shadow-sm p-4">
            <div className="flex justify-between items-center gap-4 mb-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search by NIN, Name, or Phone Number..." 
                  className="pl-9 bg-gray-50 border-gray-200 h-9 text-sm"
                />
              </div>
              <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-9 text-xs gap-2">
                <Download className="w-3.5 h-3.5" />
                Export
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs text-gray-500 font-medium">
                  <tr className="border-b border-gray-100">
                    <th className="py-3 text-left pl-2">NIN</th>
                    <th className="py-3 text-left">Name</th>
                    <th className="py-3 text-left">Plan</th>
                    <th className="py-3 text-left">Hospital</th>
                    <th className="py-3 text-left">Status</th>
                    <th className="py-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody className="text-gray-900 divide-y divide-gray-100">
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 pl-2">12345678901</td>
                    <td className="py-3">Adewale Johnson</td>
                    <td className="py-3">Basic HMO</td>
                    <td className="py-3">Lagos General</td>
                    <td className="py-3">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] px-2 h-5">Active</Badge>
                    </td>
                    <td className="py-3">
                      <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-[#1B4D3E] text-[#1B4D3E]">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 pl-2">98765432109</td>
                    <td className="py-3">Folake Adebayo</td>
                    <td className="py-3">Family Plan</td>
                    <td className="py-3">St. Nicholas</td>
                    <td className="py-3">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] px-2 h-5">Active</Badge>
                    </td>
                    <td className="py-3">
                      <Button variant="outline" size="sm" className="h-7 text-xs rounded-full border-[#1B4D3E] text-[#1B4D3E]">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 pl-2">55512345678</td>
                    <td className="py-3">Chidi Okafor</td>
                    <td className="py-3">Premium Plan</td>
                    <td className="py-3">EKO Hospital</td>
                    <td className="py-3">
                      <Badge className="bg-[#FFD700] text-[#1B4D3E] hover:bg-[#FFD700] text-[10px] px-2 h-5 font-medium">Pending Renewal</Badge>
                    </td>
                    <td className="py-3">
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

        {/* Claims Processing Queue */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">Claims Processing Queue</h2>
            <div className="flex gap-2">
              <Button variant="outline" className="h-8 text-xs border-gray-300 text-gray-600 gap-1">
                <Filter className="w-3 h-3" /> Filter
              </Button>
              <Button className="h-8 text-xs bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E]">
                Bulk Approve
              </Button>
            </div>
          </div>

          <Card className="border-none shadow-sm overflow-hidden text-sm">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Claim ID</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Hospital</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Patient</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Service</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Amount</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Date</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Status</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="group hover:bg-gray-50/50">
                  <td className="py-3 px-4 text-gray-900">CLM-2025-158</td>
                  <td className="py-3 px-4 text-gray-900">Lagos General</td>
                  <td className="py-3 px-4 text-gray-900">A. Johnson</td>
                  <td className="py-3 px-4 text-gray-600">Consultation</td>
                  <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦5,000</td>
                  <td className="py-3 px-4 text-gray-600">Nov 4, 2025</td>
                  <td className="py-3 px-4">
                    <Badge className="bg-blue-500 text-white hover:bg-blue-600 text-[10px] rounded-full px-2">New</Badge>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <Button size="sm" className="h-6 text-[10px] bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] rounded px-2">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-6 text-[10px] border-[#1B4D3E] text-[#1B4D3E] rounded px-2">
                      Reject
                    </Button>
                  </td>
                </tr>
                <tr className="group hover:bg-gray-50/50">
                  <td className="py-3 px-4 text-gray-900">CLM-2025-155</td>
                  <td className="py-3 px-4 text-gray-900">St. Nicholas</td>
                  <td className="py-3 px-4 text-gray-900">F. Adebayo</td>
                  <td className="py-3 px-4 text-gray-600">Lab Tests</td>
                  <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦12,500</td>
                  <td className="py-3 px-4 text-gray-600">Nov 3, 2025</td>
                  <td className="py-3 px-4">
                    <Badge className="bg-blue-500 text-white hover:bg-blue-600 text-[10px] rounded-full px-2">New</Badge>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <Button size="sm" className="h-6 text-[10px] bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] rounded px-2">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-6 text-[10px] border-[#1B4D3E] text-[#1B4D3E] rounded px-2">
                      Reject
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </Card>
        </div>

      </main>

      <DashboardFooter />
    </div>
  )
}
