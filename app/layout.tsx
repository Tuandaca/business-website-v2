import type React from "react"
// Updated metadata and imported necessary fonts for the business website
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Nexus - Transform Your Business with Modern Solutions",
  description:

import { Inter as V0_Font_Inter, Geist_Mono as V0_Font_Geist_Mono, Source_Serif_4 as V0_Font_Source_Serif_4 } from 'next/font/google'

// Initialize fonts
const _inter = V0_Font_Inter({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _sourceSerif_4 = V0_Font_Source_Serif_4({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })

"Discover cutting-edge business solutions powered by innovation. We deliver transformative technology, strategic expertise, and measurable results to drive growth.",
  keywords: "business solutions, digital transformation, technology consulting, innovative services, business growth",
  authors: [{ name: "Nexus Team" }],
  openGraph: {
    title: "Nexus - Modern Business Solutions",
    description: "Transform your business with cutting-edge technology and strategic expertise",
    type: "website",
    siteName: "Nexus",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus - Modern Business Solutions",
    description: "Transform your business with cutting-edge solutions",
  },
    generator: 'v0.app'
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: true,
  themeColor: "#2563eb",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Added AOS CSS library for scroll animations */}
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
