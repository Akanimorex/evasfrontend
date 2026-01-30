"use client"

import { DashboardNav } from "@/components/layouts/dashboard-header"
import { DashboardFooter } from "@/components/layouts/dashboard-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Phone, Mail } from "lucide-react"

export default function CustomerSupportPage() {
  const faqs = [
    {
      question: "How do I enroll in a health plan?",
      answer: "To enroll in a health plan, navigate to the 'Active Plan' section on your dashboard and click 'Buy New Plan'. Follow the prompts to select a plan that suits your needs."
    },
    {
      question: "Can I pay for my HMO with airtime?",
      answer: "Yes, EVAS allows you to pay for your HMO subscription using airtime. Select 'Pay with Airtime' during the checkout process."
    },
    {
      question: "How do I add dependants to my plan?",
      answer: "Go to your Active Plan details page, find the 'My Dependants' section, and click 'Add Dependant'. You will need to provide their basic details."
    },
    {
      question: "What is the difference between KYC tiers?",
      answer: "KYC tiers determine your transaction limits and access to features. Tier 1 requires basic info, while Tier 3 requires full biometric verification for higher limits."
    },
    {
      question: "How do I change my hospital/service centre?",
      answer: "You can change your hospital from the 'Active Plan' page by clicking 'Change Hospital' or by using the USSD service *347*8277#."
    },
    {
      question: "What happens if my plan expires?",
      answer: "If your plan expires, you will need to renew it to continue accessing healthcare services. You can renew instantly via the dashboard or USSD."
    }
  ]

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

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold text-[#1B4D3E] mb-2">EVAS Customer Support Center</h1>
          <p className="text-gray-600">We're here to help 24/7</p>
        </div>

        {/* Support Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {/* Live Chat */}
          <Card className="p-8 flex flex-col items-center text-center border-2 border-[#1B4D3E] shadow-sm rounded-xl">
            <div className="w-12 h-12 bg-[#FFC107] rounded-full flex items-center justify-center mb-4">
               <MessageSquare className="w-6 h-6 text-[#1B4D3E]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-sm text-gray-500 mb-6">Get instant help from our team</p>
            <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black font-medium w-full rounded-full mb-4">
              Start Chat
            </Button>
            <span className="bg-[#1B4D3E] text-white text-xs px-3 py-1 rounded-full">Available Now</span>
          </Card>

          {/* Call Us */}
          <Card className="p-8 flex flex-col items-center text-center border border-gray-100 shadow-sm rounded-xl">
            <div className="w-12 h-12 bg-[#1B4D3E] rounded-full flex items-center justify-center mb-4">
               <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
            <p className="text-sm text-gray-500 mb-6">Speak with a representative</p>
            <p className="text-[#1B4D3E] font-medium mb-1">0700-EVAS-HELP</p>
            <p className="text-gray-600 text-sm mb-6">+234 700 3827 4357</p>
            <span className="bg-[#1B4D3E] text-white text-xs px-3 py-1 rounded-full">24/7 Available</span>
          </Card>

           {/* Email Support */}
           <Card className="p-8 flex flex-col items-center text-center border border-gray-100 shadow-sm rounded-xl">
            <div className="w-12 h-12 bg-[#FFC107] rounded-full flex items-center justify-center mb-4">
               <Mail className="w-6 h-6 text-[#1B4D3E]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
            <p className="text-sm text-gray-500 mb-6">Send us a message</p>
            <p className="text-[#1B4D3E] font-medium mb-6">support@evas.ng</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
               <span>🕒</span>
               <span>Response within 2 hours</span>
            </div>
          </Card>
        </div>

        {/* Tabs Section */}
        <div className="max-w-5xl mx-auto mb-12">
           <Tabs defaultValue="ticket" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-gray-100 p-1 h-auto rounded-lg w-full grid grid-cols-3">
                <TabsTrigger 
                  value="faqs" 
                  className="px-6 py-2 text-sm font-medium data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white rounded-md transition-all"
                >
                  FAQs
                </TabsTrigger>
                <TabsTrigger 
                  value="ticket" 
                  className="px-6 py-2 text-sm font-medium data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white rounded-md transition-all"
                >
                  Submit Ticket
                </TabsTrigger>
                <TabsTrigger 
                  value="protection" 
                  className="px-6 py-2 text-sm font-medium data-[state=active]:bg-[#1B4D3E] data-[state=active]:text-white rounded-md transition-all"
                >
                  Consumer Protection
                </TabsTrigger>
              </TabsList>
            </div>

            {/* FAQs Content */}
            <TabsContent value="faqs" className="mt-0">
               <div className="mb-4">
                  <p className="text-gray-700 font-medium">Frequently Asked Questions</p>
               </div>
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-sm text-gray-700 hover:text-[#1B4D3E] hover:no-underline">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-gray-500 text-sm">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
               </div>
            </TabsContent>

            {/* Submit Ticket Content */}
            <TabsContent value="ticket" className="mt-0">
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                  <h3 className="text-sm text-gray-500 mb-6">Submit a Support Ticket</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:border-[#1B4D3E] transition-colors" placeholder="Enter your full name" />
                    </div>

                    <div className="space-y-2">
                         <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Email Address</label>
                         <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:border-[#1B4D3E] transition-colors" placeholder="your@email.com" />
                    </div>

                    <div className="space-y-2">
                         <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Phone Number</label>
                         <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:border-[#1B4D3E] transition-colors" placeholder="+234 800 000 0000" />
                    </div>
                    
                    <div className="space-y-2">
                       <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Subject</label>
                       <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:border-[#1B4D3E] transition-colors" placeholder="Brief description of your issue" />
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Message</label>
                       <textarea className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm h-32 focus:outline-none focus:border-[#1B4D3E] transition-colors resize-none" placeholder="Please describe your issue in detail..."></textarea>
                    </div>

                    <Button className="bg-[#FFC107] hover:bg-[#ffb300] text-black font-semibold w-full py-6 rounded-lg">
                        Submit Ticket
                    </Button>
                  </div>
               </div>
            </TabsContent>

            {/* Consumer Protection Content */}
            <TabsContent value="protection" className="mt-0 space-y-6">
                
                {/* Report Fraud Section */}
                <div className="bg-white rounded-xl shadow-sm border border-[#1B4D3E] p-8">
                  <div className="flex items-center gap-3 mb-4">
                     <div className="p-1 rounded-full border border-gray-200">
                        {/* Simple Alert Icon representation */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B4D3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                     </div>
                     <h3 className="text-sm font-semibold text-gray-800">Report Fraud or Service Issues</h3>
                  </div>
                  
                  <p className="text-xs text-gray-500 mb-8 max-w-3xl leading-relaxed">
                    EVAS is committed to protecting your rights and ensuring fair treatment. If you experience any fraud, unauthorized charges, or service quality issues, please report them immediately.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {/* Report Fraud Card */}
                     <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-xs font-bold text-gray-800 mb-2">Report Fraud</h4>
                        <p className="text-xs text-gray-500 mb-6">Unauthorized transactions, identity theft, or scam attempts</p>
                        <Button className="w-full bg-[#FFC107] hover:bg-[#ffb300] text-black font-semibold text-xs h-10">
                           Report Fraud
                        </Button>
                     </div>

                     {/* Service Complaint Card */}
                     <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-xs font-bold text-gray-800 mb-2">Service Complaint</h4>
                        <p className="text-xs text-gray-500 mb-6">Poor service quality, denied claims, or hospital issues</p>
                        <Button variant="outline" className="w-full border-[#1B4D3E] text-[#1B4D3E] hover:bg-green-50 font-semibold text-xs h-10 bg-transparent">
                           File Complaint
                        </Button>
                     </div>
                  </div>
                </div>

                {/* Rights Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                   <h3 className="text-sm font-semibold text-gray-800 mb-6">Your Rights as an EVAS User</h3>
                   <div className="space-y-5">
                      {[
                        { title: "Right to Information", desc: "Clear information about plans, coverage, and terms before enrollment" },
                        { title: "Right to Access Services", desc: "Timely access to healthcare services covered under your plan" },
                        { title: "Right to Fair Treatment", desc: "No discrimination based on health status, age, or income level" },
                        { title: "Right to Privacy", desc: "Protection of your personal and medical information" },
                        { title: "Right to Complain", desc: "File complaints and receive timely resolution without retaliation" }
                      ].map((right, idx) => (
                        <div key={idx} className="flex gap-3 items-start">
                           <div className="mt-0.5 shrink-0 text-[#1B4D3E]">
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                           </div>
                           <div>
                              <h4 className="text-xs font-bold text-gray-800 mb-0.5">{right.title}</h4>
                              <p className="text-xs text-gray-500">{right.desc}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                {/* Regulatory Bodies Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                   <h3 className="text-sm font-semibold text-gray-800 mb-6">Regulatory Bodies</h3>
                   <div className="grid gap-6">
                      <div>
                         <h4 className="text-xs font-bold text-gray-800 mb-1">National Health Insurance Authority (NHIA)</h4>
                         <p className="text-xs text-gray-500 mb-1">Regulates health insurance and HMO operations</p>
                         <a href="mailto:complaints@nhia.gov.ng" className="text-xs text-[#1B4D3E] font-medium hover:underline">complaints@nhia.gov.ng</a>
                      </div>
                      <div>
                         <h4 className="text-xs font-bold text-gray-800 mb-1">National Pension Commission (PenCom)</h4>
                         <p className="text-xs text-gray-500 mb-1">Regulates pension and retirement savings</p>
                         <a href="mailto:info@pencom.gov.ng" className="text-xs text-[#1B4D3E] font-medium hover:underline">info@pencom.gov.ng</a>
                      </div>
                      <div>
                         <h4 className="text-xs font-bold text-gray-800 mb-1">Consumer Protection Council (CPC)</h4>
                         <p className="text-xs text-gray-500 mb-1">General consumer rights protection</p>
                         <a href="mailto:info@cpc.gov.ng" className="text-xs text-[#1B4D3E] font-medium hover:underline">info@cpc.gov.ng</a>
                      </div>
                   </div>
                </div>

            </TabsContent>

           </Tabs>
        </div>
      </main>

      <DashboardFooter />
    </div>
  )
}
