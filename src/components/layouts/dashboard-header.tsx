"use client"

import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function DashboardNav() {
  return (
    <nav className="bg-primary text-white px-4 py-4">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white">
                <path
                  d="M9 3L5 7L9 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 13L19 17L15 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side - User Type Selector and Icons */}
        <div className="flex items-center gap-3">
          <Select defaultValue="informal-sector">
            <SelectTrigger className="w-[200px] bg-white text-foreground border-0 rounded-full">
              <SelectValue placeholder="Select user type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="informal-sector">Informal Sector User</SelectItem>
              <SelectItem value="formal-sector">Formal Sector User</SelectItem>
              <SelectItem value="corporate">Corporate User</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="ghost" size="icon" className="text-white hover:bg-primary-foreground/10 rounded-full">
            <Bell className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" className="text-white hover:bg-primary-foreground/10 rounded-full">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
