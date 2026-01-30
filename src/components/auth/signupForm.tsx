"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"


export function SignupForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    phoneNumber: "",
    nin: "",
    pin: "",
    confirmPin: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    router.push("/auth/verification")
  }

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <Card className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 md:p-10 border-2 border-primary/20">
      {/* Logo */}
      <div className="text-center mb-6">
        <h1 className="text-5xl font-bold tracking-tight">
          <span className="text-primary">ev</span>
          <span className="text-accent">a</span>
          <span className="text-primary">s</span>
        </h1>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-2">Create Your Account</h2>
        <p className="text-sm text-muted-foreground">Enter your details to get started</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Phone Number */}
        <div className="space-y-2">
          <Label htmlFor="phoneNumber" className="text-sm font-medium text-foreground">
            Phone Number
          </Label>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="+234 800 000 0000"
            value={formData.phoneNumber}
            onChange={handleChange("phoneNumber")}
            className="w-full rounded-lg border-input bg-background"
          />
        </div>

        {/* National Identity Number (NIN) */}
        <div className="space-y-2">
          <Label htmlFor="nin" className="text-sm font-medium text-foreground">
            National Identity Number (NIN)
          </Label>
          <Input
            id="nin"
            type="text"
            placeholder="Enter 11-digit NIN"
            maxLength={11}
            value={formData.nin}
            onChange={handleChange("nin")}
            className="w-full rounded-lg border-input bg-background"
          />
          <p className="text-xs text-muted-foreground">Used for identity verification</p>
        </div>

        {/* Create 4-Digit PIN */}
        <div className="space-y-2">
          <Label htmlFor="pin" className="text-sm font-medium text-foreground">
            Create 4-Digit PIN
          </Label>
          <Input
            id="pin"
            type="password"
            placeholder="••••"
            maxLength={4}
            value={formData.pin}
            onChange={handleChange("pin")}
            className="w-full rounded-lg border-input bg-background"
          />
        </div>

        {/* Confirm PIN */}
        <div className="space-y-2">
          <Label htmlFor="confirmPin" className="text-sm font-medium text-foreground">
            Confirm PIN
          </Label>
          <Input
            id="confirmPin"
            type="password"
            placeholder="••••"
            maxLength={4}
            value={formData.confirmPin}
            onChange={handleChange("confirmPin")}
            className="w-full rounded-lg border-input bg-background"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 rounded-xl text-base mt-6"
        >
          Continue to Verification
        </Button>
      </form>
    </Card>
  )
}
