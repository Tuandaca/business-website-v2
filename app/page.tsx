"use client"

import { useEffect } from "react"
import Header from "@/components/header"
import HeroKeyboard from "@/components/hero-keyboard"
import FeaturedModels from "@/components/featured-models"
import SwitchTypes from "@/components/switch-types"
import WhyChoose from "@/components/why-choose"
import Testimonials from "@/components/testimonials"
import Collections from "@/components/collections"
import Footer from "@/components/footer"

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).AOS) {
      ;(window as any).AOS.init({
        duration: 800,
        once: true,
        easing: "ease-in-out",
      })
    }
  }, [])

  return (
    <main className="w-full overflow-hidden">
      <Header />
      <HeroKeyboard />
      <FeaturedModels />
      <SwitchTypes />
      <WhyChoose />
      <Collections />
      <Testimonials />
      <Footer />
    </main>
  )
}
