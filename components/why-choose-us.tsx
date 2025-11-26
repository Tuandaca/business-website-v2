"use client"

import { Check } from "lucide-react"

export default function WhyChooseUs() {
  const reasons = [
    "Proven track record of success and customer satisfaction",
    "Expert team with decades of combined experience",
    "Customized solutions tailored to your specific needs",
    "Cutting-edge technology and best practices",
    "Exceptional support and dedicated account management",
    "Competitive pricing with transparent billing",
  ]

  return (
    <section className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image placeholder */}
          <div data-aos="fade-right">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl aspect-square flex items-center justify-center hover:shadow-2xl transition-all duration-300 border border-blue-200">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mx-auto mb-4 shadow-lg" />
                <p className="text-gray-600 font-semibold">Premium Features</p>
                <p className="text-sm text-gray-500">Cutting-edge solutions</p>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div data-aos="fade-left">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 text-balance leading-tight">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We stand out because we combine innovation, expertise, and customer-first values to deliver exceptional
              results every single time. Our commitment to excellence is unmatched.
            </p>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 group"
                  data-aos="slide-left"
                  data-aos-delay={String(index * 50)}
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 text-white group-hover:scale-110 transform transition-all duration-300 shadow-sm">
                      <Check className="w-4 h-4" strokeWidth={3} />
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
