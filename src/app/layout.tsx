import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "EVAS Platform — Digital Citizen Services for Nigerians",
  description:
    "A unified digital gateway for Nigerians to access Health Insurance, HMOs, Education Savings, and Pension Plans. Register, manage health plans, buy airtime and data — all in one place.",
  keywords: "EVAS, Nigeria, health insurance, HMO, education savings, pension, airtime, data, citizen services",
  authors: [{ name: "EVAS Platform" }],
  openGraph: {
    title: "EVAS Platform — Digital Citizen Services",
    description: "Manage health, education, retirement, and more in one place",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
