"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import WhyChooseUs from "@/components/why-choose-us"
import Testimonials from "@/components/testimonials"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [aosInitialized, setAosInitialized] = useState(false)

  useEffect(() => {
    // Dynamically import and initialize AOS
    import("aos").then((AOS) => {
      AOS.init({
        duration: 1000,
        once: true,
        easing: "ease-in-out",
      })
      setAosInitialized(true)
    })
  }, [])

  return (
    <main className="w-full">
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
