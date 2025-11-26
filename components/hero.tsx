"use client"

import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50 -z-10" />

      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 -z-10" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 text-balance leading-tight"
          data-aos="fade-up"
        >
          Modern Solutions for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Your Business
          </span>
        </h1>

        <p
          className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto text-balance leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Empower your organization with cutting-edge technology and strategic expertise. We deliver transformative
          solutions that drive growth and innovation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-200 flex items-center justify-center gap-2 font-semibold text-base hover:scale-105 transform">
            Explore Services
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 font-semibold text-base">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
