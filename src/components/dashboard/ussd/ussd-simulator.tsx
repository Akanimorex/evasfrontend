"use client"

import React from "react"
import { Smartphone } from "lucide-react"

export interface USSDMenuItem {
  label: string
  action?: () => void
}

interface USSDSimulatorProps {
  headerText?: string
  welcomeText?: string
  menuItems: (string | USSDMenuItem)[]
  footerCode: string
}

export function USSDSimulator({
  headerText = "EVAS USSD",
  welcomeText = "Welcome to EVAS",
  menuItems,
  footerCode,
}: USSDSimulatorProps) {
  return (
    <div className="relative w-full max-w-sm mx-auto mb-10">
      {/* USSD Card */}
      <div className="bg-white rounded-[24px] shadow-xl overflow-hidden border-2 border-[#1B4D3E]">
        {/* Header */}
        <div className="bg-[#064e3b] px-6 py-4 flex items-center justify-center relative">
          <Smartphone className="w-5 h-5 text-white absolute left-6" />
          <span className="text-white font-medium text-sm tracking-wide">{headerText}</span>
        </div>
        
        {/* Screen Content */}
        <div className="p-8 min-h-[320px] flex flex-col items-center justify-center bg-white">
          <div className="text-center w-full max-w-[260px]">
            {/* Inner Content Card */}
            <div className="bg-[#F9FAFB] rounded-xl p-6 mb-6">
              <p className="text-sm font-medium text-gray-900 mb-6">{welcomeText}</p>
              
              <div className="text-left text-sm text-gray-800 space-y-3 font-medium">
                {menuItems.map((item, index) => {
                  const label = typeof item === 'string' ? item : item.label
                  // Ensure numbered lists if not provided in text
                  const displayLabel = /^\d+\./.test(label) ? label : `${index + 1}. ${label}`
                  
                  return (
                    <p key={index}>{displayLabel}</p>
                  )
                })}
              </div>
            </div>

            <div className="">
               <p className="text-xs text-gray-400 font-mono tracking-widest">{footerCode}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Shadow effect */}
      <div className="absolute -bottom-4 left-10 right-10 h-8 bg-black/5 blur-xl rounded-full -z-10"></div>
    </div>
  )
}
