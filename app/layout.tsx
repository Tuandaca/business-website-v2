import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

import { Poppins, Playfair_Display, Inter as V0_Font_Inter, Geist_Mono as V0_Font_Geist_Mono, Source_Serif_4 as V0_Font_Source_Serif_4 } from 'next/font/google'

// Initialize fonts
const _inter = V0_Font_Inter({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _sourceSerif_4 = V0_Font_Source_Serif_4({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })

const poppins = Poppins({ subsets: ["latin"], weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"] })
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] })

export const metadata: Metadata = {
  title: "Mechanical Keyboards Pro - Premium Gaming Keyboards",
  description:
    "Discover the ultimate collection of mechanical keyboards for gaming, typing, and creative work. Premium switches, customizable designs, and unbeatable performance.",
  keywords: "mechanical keyboards, gaming keyboards, keyboard switches, mechanical typing, custom keyboards",
  authors: [{ name: "Mechanical Keyboards Pro" }],
  openGraph: {
    title: "Mechanical Keyboards Pro - Premium Gaming Keyboards",
    description: "Ultimate collection of mechanical keyboards for gaming and typing enthusiasts",
    type: "website",
    siteName: "Mechanical Keyboards Pro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mechanical Keyboards Pro",
    description: "Premium mechanical keyboards for gamers and professionals",
  },
    generator: 'v0.app'
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: true,
  themeColor: "#1a1a1a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-black text-white">
        {children}
        <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
        <script>
          {`
            if (typeof window !== 'undefined') {
              window.addEventListener('load', () => {
                AOS.init({ duration: 800, once: true });
              });
            }
          `}
        </script>
      </body>
    </html>
  )
}
