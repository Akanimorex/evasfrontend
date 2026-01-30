"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Wallet,
  TrendingUp,
  FileText,
  Download,
  Key,
  ExternalLink
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts'
import Link from "next/link"

// Mock Data for Charts
const fundsData = [
  { name: 'Jan', value: 14500000 },
  { name: 'Jul', value: 18000000 },
  { name: 'Aug', value: 22000000 },
  { name: 'Sep', value: 25000000 },
  { name: 'Oct', value: 28500000 },
  { name: 'Nov', value: 32800000 },
]

const performanceData = [
  { name: 'Jun', contributions: 2.8, returns: 0.2 },
  { name: 'Jul', contributions: 2.9, returns: 0.3 },
  { name: 'Aug', contributions: 3.5, returns: 0.4 },
  { name: 'Sep', contributions: 3.4, returns: 0.5 },
  { name: 'Oct', contributions: 4.8, returns: 0.6 },
  { name: 'Nov', contributions: 5.7, returns: 0.7 },
]

export default function MicroPensionPage() {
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
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">EVAS Micro Pension - Administrator Portal</h1>
          <p className="text-sm text-muted-foreground">Manage contributors and pension funds</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Contributors</p>
              <p className="text-[#1B4D3E] font-medium text-lg">8,450</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 15% vs last month</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <Users className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Funds Under Management</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦32.8M</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ 21% vs last month</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <Wallet className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Average ROI</p>
              <p className="text-[#1B4D3E] font-medium text-lg">8.5%</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ Annual</p>
            </div>
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-white">
              <TrendingUp className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">This Month</p>
              <p className="text-[#1B4D3E] font-medium text-lg">₦5.7M</p>
              <p className="text-xs text-[#1B4D3E] mt-1">↑ Contributions</p>
            </div>
            <div className="w-10 h-10 bg-[#FFD700] rounded-xl flex items-center justify-center text-[#1B4D3E]">
              <FileText className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Funds Under Management */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Total Funds Under Management</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fundsData}>
                  <defs>
                    <linearGradient id="colorFunds" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1B4D3E" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#1B4D3E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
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
                    tickFormatter={(value) => `₦${(value/1000000).toFixed(1)}M`}
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number | string | Array<number | string> | undefined) => [`₦${(Number(value || 0)/1000000).toFixed(1)}M`, 'Funds']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#1B4D3E" 
                    fillOpacity={1} 
                    fill="url(#colorFunds)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Contributions vs Returns */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Contributions vs Returns</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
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
                    tickFormatter={(value) => `₦${value}M`}
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number | string | Array<number | string> | undefined, name: string | undefined) => [`₦${value}M`, name === 'contributions' ? 'Contributions' : 'Returns']}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="rect"
                    formatter={(value) => <span className="text-xs text-gray-500 capitalize">{value}</span>}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="contributions" 
                    stroke="#1B4D3E" 
                    strokeWidth={2} 
                    dot={{ fill: '#1B4D3E', r: 3 }} 
                    activeDot={{ r: 5 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="returns" 
                    stroke="#FFD700" 
                    strokeWidth={2} 
                    dot={{ fill: '#FFD700', r: 3 }} 
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Contributors Table */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-500">Contributors</h2>
            <Button variant="outline" className="text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 h-8 text-xs gap-2">
              <Download className="w-3.5 h-3.5" />
              Export Data
            </Button>
          </div>

          <Card className="border-none shadow-sm overflow-hidden text-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">NIN</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Name</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Plan Type</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Monthly Contribution</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Total Balance</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Frequency</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Next Payment</th>
                    <th className="py-3 px-4 text-left font-medium text-gray-500 text-xs">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">12345678901</td>
                    <td className="py-3 px-4 text-gray-900">Adewale Johnson</td>
                    <td className="py-3 px-4 text-gray-600">MP9 Basic</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦1,000</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦125,000</td>
                    <td className="py-3 px-4 text-gray-600">Monthly</td>
                    <td className="py-3 px-4 text-gray-600">Nov 25, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">98765432109</td>
                    <td className="py-3 px-4 text-gray-900">Folake Adebayo</td>
                    <td className="py-3 px-4 text-gray-600">MP9 Premium</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦5,000</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦485,200</td>
                    <td className="py-3 px-4 text-gray-600">Monthly</td>
                    <td className="py-3 px-4 text-gray-600">Nov 15, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">55512345678</td>
                    <td className="py-3 px-4 text-gray-900">Chidi Okafor</td>
                    <td className="py-3 px-4 text-gray-600">MP9 Standard</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦2,500</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦78,950</td>
                    <td className="py-3 px-4 text-gray-600">Bi-weekly</td>
                    <td className="py-3 px-4 text-gray-600">Nov 10, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#FFD700] text-[#1B4D3E] hover:bg-[#FFD700] text-[10px] rounded-full px-2 font-medium">Pending</Badge>
                    </td>
                  </tr>
                  <tr className="group hover:bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-900">45698765432</td>
                    <td className="py-3 px-4 text-gray-900">Amina Ibrahim</td>
                    <td className="py-3 px-4 text-gray-600">MPP Basic</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦500</td>
                    <td className="py-3 px-4 text-[#1B4D3E] font-medium">₦34,500</td>
                    <td className="py-3 px-4 text-gray-600">Weekly</td>
                    <td className="py-3 px-4 text-gray-600">Nov 8, 2025</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-[#1B4D3E] text-white hover:bg-[#1B4D3E] text-[10px] rounded-full px-2">Active</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Metrics and API Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Performance Metrics */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Performance Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Total Contributors</span>
                <span className="text-[#1B4D3E] font-medium">8,450</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Active Accounts</span>
                <span className="text-[#15803d] font-medium">7,823 (92.6%)</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Average Balance</span>
                <span className="text-[#1B4D3E] font-medium">₦38,820</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Avg. Monthly Contribution</span>
                <span className="text-[#15803d] font-medium">₦2,145</span>
              </div>
            </div>
          </Card>

          {/* Investment Returns */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Investment Returns</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">YTD Returns</span>
                <span className="text-[#1B4D3E] font-medium">8.5%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">3-Year Average</span>
                <span className="text-[#15803d] font-medium">9.2%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Total Interest Paid</span>
                <span className="text-[#1B4D3E] font-medium">₦2,787,500</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Fund Rating</span>
                <span className="text-[#15803d] font-medium">AAA</span>
              </div>
            </div>
          </Card>

          {/* API Integration */}
          <Card className="p-6 border-[#1B4D3E] border shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">API Integration</h3>
              <p className="text-xs text-gray-500 mb-6">
                Integrate EVAS pension services with your systems using our secure API.
              </p>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-[#FFD700] hover:bg-[#e6c200] text-[#1B4D3E] text-xs font-medium">
                <Key className="w-3.5 h-3.5 mr-2" />
                Generate API Token
              </Button>
              <Button variant="outline" className="w-full text-[#1B4D3E] border-[#1B4D3E] hover:bg-[#1B4D3E]/5 text-xs">
                View Documentation
              </Button>
            </div>
          </Card>
        </div>

      </main>

      <DashboardFooter />
    </div>
  )
}
