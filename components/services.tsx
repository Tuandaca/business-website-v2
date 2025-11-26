"use client"

import { Zap, BarChart3, Lock, Smartphone, Users, Cpu } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: "Performance",
      description: "Lightning-fast solutions optimized for maximum efficiency and minimal latency.",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Data-driven insights to help you make informed business decisions.",
    },
    {
      icon: Lock,
      title: "Security",
      description: "Enterprise-grade security protocols to protect your data and assets.",
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Responsive design that works seamlessly across all devices.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Tools designed to enhance team productivity and communication.",
    },
    {
      icon: Cpu,
      title: "AI-Powered",
      description: "Leveraging artificial intelligence for intelligent automation.",
    },
  ]

  return (
    <section id="services" className="py-20 sm:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance leading-tight">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance leading-relaxed">
            Comprehensive solutions tailored to your unique business needs, goals, and growth trajectory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const delayMs = String(index * 100)
            return (
              <div
                key={index}
                className="p-8 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100 hover:border-blue-200"
                data-aos="fade-up"
                data-aos-delay={delayMs}
              >
                <div className="mb-5 p-4 bg-blue-100 w-fit rounded-lg group-hover:bg-blue-600 transition-all duration-300 group-hover:scale-110 transform">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
