"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Shield,
  Building2,
  DollarSign,
  MapPin,
  Filter,
  Download,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts'

// Mock Data for Charts
const regionData = [
  { name: 'Lagos', value: 45000 },
  { name: 'Kano', value: 32000 },
  { name: 'Abuja', value: 28000 },
  { name: 'Rivers', value: 25000 },
  { name: 'Oyo', value: 22000 },
  { name: 'Others', value: 48000 },
]

const growthData = [
  { name: 'Jan', enrollees: 140000, hmos: 30, hospitals: 400 },
  { name: 'Jul', enrollees: 155000, hmos: 35, hospitals: 420 },
  { name: 'Aug', enrollees: 165000, hmos: 38, hospitals: 450 },
  { name: 'Sep', enrollees: 175000, hmos: 40, hospitals: 480 },
  { name: 'Oct', enrollees: 185000, hmos: 42, hospitals: 500 },
  { name: 'Nov', enrollees: 200000, hmos: 47, hospitals: 520 },
]

export default function RegulatoryAdminPage() {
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
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">EVAS Platform - Regulatory & Administrative Dashboard</h1>
          <p className="text-sm text-muted-foreground">National Health Insurance & Pension Oversight</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Enrollees</p>
              <p className="text-[#1B4D3E] font-medium text-lg">200,000</p>
              <p className="text-xs text-[#15803d] mt-1">↑ 4.2% vs last month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Active HMOs</p>
              <p className="text-[#1B4D3E] font-medium text-lg">47</p>
              <p className="text-xs text-[#15803d] mt-1">↑ 2 new this month</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <Shield className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Hospitals/Clinics</p>
              <p className="text-[#1B4D3E] font-medium text-lg">520</p>
              <p className="text-xs text-[#15803d] mt-1">↑ 19 new this month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Building2 className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Value</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦1.6B</p>
              <p className="text-xs text-[#15803d] mt-1">↑ Under management</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <DollarSign className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Enrollees by Region */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Enrollees by Region</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionData}>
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
                    tickFormatter={(value) => `${value/1000}k`}
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar 
                    dataKey="value" 
                    fill="#1B4D3E" 
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Platform Growth Trends */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Platform Growth Trends</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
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
                    tickFormatter={(value) => `${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="rect"
                    formatter={(value) => <span className="text-xs text-gray-500 capitalize">{value}</span>}
                  />
                  <Line type="monotone" dataKey="enrollees" stroke="#1B4D3E" strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}} name="Enrollees" />
                  <Line type="monotone" dataKey="hmos" stroke="#10B981" strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}} name="HMOs" />
                  <Line type="monotone" dataKey="hospitals" stroke="#FFD700" strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}} name="Hospitals" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Nationwide Coverage Map Section */}
        <Card className="p-6 border-none shadow-sm mb-8 bg-[#FAFAFA]">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-4 h-4 text-[#1B4D3E]" />
            <h3 className="text-sm font-semibold text-gray-900">Nationwide Coverage Map</h3>
          </div>
          
          <div className="bg-white rounded-xl p-8 mb-6 flex flex-col items-center justify-center min-h-[300px] border border-gray-100">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-8 h-8 text-[#1B4D3E]" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Interactive Nigeria Map</h4>
            <p className="text-sm text-gray-500 text-center max-w-md">
              Real-time visualization of active enrollees, hospitals, and HMO providers across all 36 states and FCT. Click on states to view detailed regional statistics.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-[#1B4D3E] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">North Central</p>
              <p className="text-[#1B4D3E] font-bold">42,000</p>
            </div>
            <div className="bg-white border border-[#FFD700] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">North East</p>
              <p className="text-[#1B4D3E] font-bold">28,000</p>
            </div>
            <div className="bg-white border border-[#1B4D3E] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">North West</p>
              <p className="text-[#1B4D3E] font-bold">38,000</p>
            </div>
            <div className="bg-white border border-[#FFD700] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">South East</p>
              <p className="text-[#1B4D3E] font-bold">24,000</p>
            </div>
            <div className="bg-white border border-[#1B4D3E] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">South South</p>
              <p className="text-[#1B4D3E] font-bold">31,000</p>
            </div>
            <div className="bg-white border border-[#FFD700] rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">South West</p>
              <p className="text-[#1B4D3E] font-bold">37,000</p>
            </div>
          </div>
        </Card>

        {/* HMO Licensing & Compliance */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">HMO Licensing & Compliance</h2>
            <div className="flex gap-2">
              <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-8 text-xs gap-2">
                <Filter className="w-3.5 h-3.5" />
                Filter
              </Button>
              <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] h-8 text-xs">
                Review Applications
              </Button>
            </div>
          </div>

          <Card className="border-none shadow-sm overflow-hidden text-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">HMO Name</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">License No.</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Status</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Enrollees</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Hospitals</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Compliance Score</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Expiry Date</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">Hygeia HMO</td>
                    <td className="py-3 px-4 text-gray-600">HMO-001-2024</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">32,650</td>
                    <td className="py-3 px-4 text-gray-600">97</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">98%</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">Dec 31, 2028</td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="h-6 text-[10px] rounded-full border-[#1B4D3E] text-[#1B4D3E] px-3">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">Reliance HMO</td>
                    <td className="py-3 px-4 text-gray-600">HMO-015-2024</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">28,920</td>
                    <td className="py-3 px-4 text-gray-600">83</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">92%</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">Jan 15, 2028</td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="h-6 text-[10px] rounded-full border-[#1B4D3E] text-[#1B4D3E] px-3">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">HealthFirst HMO</td>
                    <td className="py-3 px-4 text-gray-600">HMO-033-2024</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#FFD700] text-[#1B4D3E] hover:bg-[#FFD700] text-[10px] rounded-full px-2 font-medium">Under Review</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">0</td>
                    <td className="py-3 px-4 text-gray-600">15</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">Pending</td>
                    <td className="py-3 px-4 text-gray-600">-</td>
                    <td className="py-3 px-4">
                      <Button size="sm" className="h-6 text-[10px] rounded-full bg-[#FFD700] text-[#1B4D3E] hover:bg-[#e6c200] px-3">
                        Review
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Development Finance & Subsidies */}
        <Card className="p-6 border-[#1B4D3E] border shadow-sm mb-8 overflow-hidden relative">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">Development Finance & Subsidies</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1B4D3E] rounded-lg p-5 text-white">
              <p className="text-xs opacity-80 mb-1">Total DFI Funding</p>
              <p className="text-2xl font-bold mb-2">₦450M</p>
              <p className="text-[10px] opacity-80">World Bank & AfDB</p>
            </div>
            
            <div className="bg-[#FFD700] rounded-lg p-5 text-[#1B4D3E]">
              <p className="text-xs opacity-80 mb-1">Subsidies Distributed</p>
              <p className="text-2xl font-bold mb-2">₦280M</p>
              <p className="text-[10px] opacity-80">62.2% of allocation</p>
            </div>

            <div className="bg-gray-100 rounded-lg p-5 text-gray-900">
              <p className="text-xs text-gray-500 mb-1">Beneficiaries</p>
              <p className="text-2xl font-bold mb-2 text-[#1B4D3E]">125,000</p>
              <p className="text-[10px] text-gray-500">Informal sector workers</p>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] text-xs h-9">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Approve Grants
            </Button>
            <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 text-xs h-9">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
          </div>
        </Card>

        {/* Bottom Stats & Consumer Protection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-semibold text-gray-900 mb-4">Monthly Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs items-center">
                <span className="text-gray-500">New Enrollments</span>
                <span className="font-bold text-[#1B4D3E]">8,000</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Total Claims Processed</span>
                <span className="font-bold text-[#15803d]">45,234</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Claims Value</span>
                <span className="font-bold text-[#15803d]">₦125M</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Average Claim</span>
                <span className="font-bold text-[#15803d]">₦2,783</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Platform Uptime</span>
                <span className="font-bold text-[#15803d]">99.8%</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-900 mb-4">Consumer Protection</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs items-center">
                <span className="text-gray-500">Complaints Received</span>
                <span className="font-bold text-gray-900">234</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Resolved</span>
                <span className="font-bold text-[#15803d]">198 (84.6%)</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Pending</span>
                <span className="font-bold text-[#FFD700]">36</span>
              </div>
              <div className="flex justify-between text-xs items-center border-t border-dashed border-gray-200 pt-2">
                <span className="text-gray-500">Avg. Resolution Time</span>
                <span className="font-bold text-gray-900">2.3 days</span>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4 text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 text-xs h-8">
              View Complaint Queue
            </Button>
          </div>
        </div>

      </main>

      <DashboardFooter />
    </div>
  )
}
