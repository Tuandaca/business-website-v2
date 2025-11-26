"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@nexus.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Business Ave, Tech City, TC 12345",
    },
  ]

  return (
    <section id="contact" className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance leading-tight">Get In Touch</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance leading-relaxed">
            Have a question or ready to get started? We'd love to hear from you. Reach out today!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            const delayValue = String(index * 100)
            return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl text-center hover:shadow-lg transition-all duration-300 hover:scale-105 transform border border-gray-200 hover:border-blue-300 group"
                data-aos="fade-up"
                data-aos-delay={delayValue}
              >
                <div className="inline-block p-4 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {info.label}
                </h3>
                <p className="text-gray-600">{info.value}</p>
              </div>
            )
          })}
        </div>

        <div className="max-w-2xl mx-auto" data-aos="fade-up">
          <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-8 rounded-xl border border-gray-200">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 bg-white"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 bg-white"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 bg-white resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-lg font-semibold hover:scale-105 transform"
            >
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-green-50 border border-green-300 rounded-lg text-center text-green-700 font-semibold animate-pulse">
                ✓ Message sent successfully! We'll get back to you soon.
              </div>
            )}
          </form>

          {/* Map placeholder */}
          <div className="mt-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden h-96 flex items-center justify-center border border-gray-300 hover:shadow-lg transition-all duration-300">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-semibold">Google Map Integration</p>
              <p className="text-sm text-gray-500">Add your map API key to embed your location</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
