"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Calendar, Wallet, TrendingUp, Users, AlertCircle, Phone, Smartphone } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <DashboardNav />

      {/* Demo Banner */}
      <div className="bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="secondary" className="bg-primary text-white font-semibold">
              DEMO
            </Badge>
            <span>
              This is a demonstration of the EVAS Platform. Use the dropdown above to explore different user types and
              features.
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">Welcome Back, Adewale 👋</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage your health, savings, and services</p>
          </div>
          <Link href="/dashboard/customer-support">
            <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
              Chat with Doctor
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Active Plan */}
          <Link href="/dashboard/active-plan" className="block h-full">
            <Card className="p-5 bg-white h-full cursor-pointer hover:shadow-md transition-shadow border-transparent hover:border-primary/20">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Active Plan</p>
                  <p className="text-lg font-bold text-foreground">Basic HMO</p>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
              </div>
            </Card>
          </Link>

          {/* Next Renewal */}
          <Card className="p-5 bg-white">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Next Renewal</p>
                <p className="text-lg font-bold text-foreground">12 Days</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
            </div>
          </Card>

          {/* Wallet Balance */}
          <Card className="p-5 bg-white">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Wallet Balance</p>
                <p className="text-lg font-bold text-foreground">N2,450</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>

          {/* This Month */}
          <Card className="p-5 bg-white">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">This Month</p>
                <p className="text-lg font-bold text-foreground">N850</p>
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <span>↓ 5% vs last month</span>
                </p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="education-savings" className="mb-8">
          <TabsList className="bg-gray-100 p-1 h-auto rounded-lg grid grid-cols-4 w-full">
            <TabsTrigger
              value="health-plans"
              className="rounded-md data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white px-4 py-2 text-sm font-medium transition-all"
            >
              Health Plans
            </TabsTrigger>
            <TabsTrigger
              value="education-savings"
              className="rounded-md data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white px-4 py-2 text-sm font-medium transition-all"
            >
              Education Savings
            </TabsTrigger>
            <TabsTrigger
              value="retirement"
              className="rounded-md data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white px-4 py-2 text-sm font-medium transition-all"
            >
              Retirement
            </TabsTrigger>
            <TabsTrigger
              value="services"
              className="rounded-md data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white px-4 py-2 text-sm font-medium transition-all"
            >
              Services
            </TabsTrigger>
          </TabsList>

          <TabsContent value="health-plans" className="mt-8">
            {/* Section Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-foreground">Your Health Insurance</h2>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 bg-transparent">
                View All Plans
              </Button>
            </div>

            {/* Health Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Basic HMO Plan */}
              <Card className="p-6 bg-white relative">
                <Badge className="absolute top-4 right-4 bg-primary text-white">Active</Badge>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Basic HMO Plan</h3>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-foreground">
                    N85 <span className="text-sm font-normal text-muted-foreground">/month</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">General consultation, Basic medications</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>1 beneficiaries</span>
                </div>
              </Card>

              {/* Family HMO Plan */}
              <Card className="p-6 bg-white">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Family HMO Plan</h3>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-foreground">
                    N2,500 <span className="text-sm font-normal text-muted-foreground">/month</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Up to 4 dependants, Full coverage</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>4 beneficiaries</span>
                </div>
              </Card>

              {/* Premium Health Plan */}
              <Card className="p-6 bg-white">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Premium Health Plan</h3>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-foreground">
                    N5,000 <span className="text-sm font-normal text-muted-foreground">/month</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">All services + Specialist care</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>6 beneficiaries</span>
                </div>
              </Card>
            </div>

            {/* Renewal Banner */}
            <Card className="p-6 bg-white border-2 border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Renew Your Plan Today</h3>
                    <p className="text-sm text-muted-foreground">Your Basic HMO plan expires in 12 days</p>
                  </div>
                </div>
                <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black">Renew Now</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="education-savings" className="mt-8">
             <div className="mb-6">
                <p className="text-gray-700 font-medium">Education Savings Plans (MPP)</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Children's Education Fund */}
                <Card className="p-8 bg-white border-gray-100">
                   <h3 className="text-gray-700 font-medium mb-8">Children's Education Fund</h3>
                   
                   <div className="flex justify-between items-end mb-2">
                      <div>
                         <p className="text-sm text-gray-500 mb-1">Current</p>
                         <p className="text-green-600 font-bold hidden">N45,000</p> {/* Hide for proper alignment trick or just layout below */}
                      </div>
                      <div className="text-right">
                         <p className="text-sm text-gray-500 mb-1">Target</p>
                         <p className="text-gray-400 font-bold hidden">N100,000</p>
                      </div>
                   </div>

                   {/* Custom Labels Layout */}
                   <div className="relative h-20 mb-2">
                      <div className="absolute left-0 bottom-8">
                         <p className="text-xs text-gray-500 mb-1">Current</p>
                      </div>
                       <div className="absolute right-0 bottom-8 text-right">
                         <p className="text-xs text-gray-500 mb-1">Target</p>
                      </div>
                      
                      {/* The bar container */}
                      <div className="absolute bottom-4 w-full h-3 bg-green-50 rounded-full overflow-hidden">
                         <div className="h-full bg-[#FFC107] rounded-full" style={{ width: '45%' }}></div>
                      </div>

                      {/* Amounts */}
                      <div className="absolute left-0 bottom-8 mb-4">
                          <p className="text-green-700 font-bold text-lg">N45,000</p>
                      </div>
                      <div className="absolute right-0 bottom-8 mb-4">
                          <p className="text-gray-400 font-bold text-lg">N100,000</p>
                      </div>

                      <div className="absolute w-full text-center bottom-0">
                         <span className="text-green-700 text-sm font-medium">45% Complete</span>
                      </div>
                   </div>
                </Card>

                {/* Start New Savings Plan */}
                <Card className="p-8 bg-white border-gray-100 flex flex-col justify-between">
                   <div>
                      <h3 className="text-gray-700 font-medium mb-4">Start New Savings Plan</h3>
                      <p className="text-gray-500 text-sm mb-6">
                        Save for your child's future education with flexible monthly contributions from N500
                      </p>
                   </div>
                   <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black w-full font-medium">
                      Create Savings Plan
                   </Button>
                </Card>
             </div>

             {/* Renewal Banner (Moved to global or replicated) */}
             <Card className="p-6 bg-white border-2 border-[#1B4D3E] rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                     {/* Just spacing, design shows clean text */}
                  </div>
                  <div className="-ml-12"> {/* fast fix to align text left */}
                    <h3 className="font-bold text-gray-900 mb-1">Renew Your Plan Today</h3>
                    <p className="text-sm text-gray-500">Your Basic HMO plan expires in 12 days</p>
                  </div>
                </div>
                <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black font-medium px-6">Renew Now</Button>
              </div>
            </Card>

          </TabsContent>

          <TabsContent value="retirement" className="mt-8">
             <div className="mb-6">
                <p className="text-gray-700 font-medium">Micro Pension Plans</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* My Retirement Savings */}
                <Card className="p-8 bg-white border-gray-100">
                   <h3 className="text-gray-700 font-medium mb-8">My Retirement Savings</h3>
                   
                   <div className="flex justify-between items-end mb-2">
                      <div>
                         <p className="text-sm text-gray-500 mb-1">Current</p>
                         <p className="text-green-600 font-bold hidden">N125,000</p>
                      </div>
                      <div className="text-right">
                         <p className="text-sm text-gray-500 mb-1">Target</p>
                         <p className="text-gray-400 font-bold hidden">N500,000</p>
                      </div>
                   </div>

                   {/* Custom Labels Layout */}
                   <div className="relative h-20 mb-2">
                      <div className="absolute left-0 bottom-8">
                         <p className="text-xs text-gray-500 mb-1">Current</p>
                      </div>
                       <div className="absolute right-0 bottom-8 text-right">
                         <p className="text-xs text-gray-500 mb-1">Target</p>
                      </div>
                      
                      {/* The bar container */}
                      <div className="absolute bottom-4 w-full h-3 bg-green-50 rounded-full overflow-hidden">
                         <div className="h-full bg-[#FFC107] rounded-full" style={{ width: '25%' }}></div>
                      </div>

                      {/* Amounts */}
                      <div className="absolute left-0 bottom-8 mb-4">
                          <p className="text-green-700 font-bold text-lg">N125,000</p>
                      </div>
                      <div className="absolute right-0 bottom-8 mb-4">
                          <p className="text-gray-400 font-bold text-lg">N500,000</p>
                      </div>

                      <div className="absolute w-full text-center bottom-0">
                         <span className="text-green-700 text-sm font-medium">25% Complete</span>
                      </div>
                   </div>
                </Card>

                {/* Pension Benefits */}
                <Card className="p-8 bg-[#1B4D3E] border border-[#FFC107] text-white">
                   <h3 className="text-white/90 font-medium mb-8">Pension Benefits</h3>
                   
                   <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-white/10 pb-4">
                         <span className="text-white/80 text-sm">Monthly Contribution:</span>
                         <span className="text-[#FFC107] font-bold">N1,200</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-white/10 pb-4">
                         <span className="text-white/80 text-sm">Total Saved:</span>
                         <span className="text-[#FFC107] font-bold">N125,000</span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                         <span className="text-white/80 text-sm">Est. Returns:</span>
                         <span className="text-[#FFC107] font-bold">8.5% p.a.</span>
                      </div>
                   </div>
                </Card>
             </div>

             {/* Renewal Banner */}
             <Card className="p-6 bg-white border-2 border-[#1B4D3E] rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  </div>
                  <div className="-ml-12">
                    <h3 className="font-bold text-gray-900 mb-1">Renew Your Plan Today</h3>
                    <p className="text-sm text-gray-500">Your Basic HMO plan expires in 12 days</p>
                  </div>
                </div>
                <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black font-medium px-6">Renew Now</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="services" className="mt-8">
             <div className="mb-6">
                <p className="text-gray-700 font-medium">Quick Services</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Buy Airtime */}
                <Card className="p-8 bg-white border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                   <div className="w-12 h-12 bg-[#FFC107] rounded-xl flex items-center justify-center mb-6">
                      <Phone className="w-6 h-6 text-black" />
                   </div>
                   <h3 className="font-bold text-gray-900 mb-1">Buy Airtime</h3>
                   <p className="text-sm text-gray-500">Top up your phone</p>
                </Card>

                {/* Buy Data */}
                <Card className="p-8 bg-white border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                   <div className="w-12 h-12 bg-[#1B4D3E] rounded-xl flex items-center justify-center mb-6">
                      <Smartphone className="w-6 h-6 text-white" />
                   </div>
                   <h3 className="font-bold text-gray-900 mb-1">Buy Data</h3>
                   <p className="text-sm text-gray-500">Internet bundles</p>
                </Card>

                {/* Cable TV */}
                <Card className="p-8 bg-white border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                   <div className="w-12 h-12 bg-[#FFC107] rounded-xl flex items-center justify-center mb-6">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-black"><rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
                   </div>
                   <h3 className="font-bold text-gray-900 mb-1">Cable TV</h3>
                   <p className="text-sm text-gray-500">DSTV, GOTV, Startimes</p>
                </Card>
             </div>

             {/* Renewal Banner */}
             <Card className="p-6 bg-white border-2 border-[#1B4D3E] rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  </div>
                  <div className="-ml-12">
                    <h3 className="font-bold text-gray-900 mb-1">Renew Your Plan Today</h3>
                    <p className="text-sm text-gray-500">Your Basic HMO plan expires in 12 days</p>
                  </div>
                </div>
                <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black font-medium px-6">Renew Now</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <DashboardFooter />
    </div>
  )
}
