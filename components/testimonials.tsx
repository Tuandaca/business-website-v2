"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Innovations Inc",
      text: "Working with this team has been transformative. Their expertise and dedication resulted in a 40% increase in our productivity.",
      rating: 5,
      image: "👩‍💼",
    },
    {
      name: "Michael Chen",
      company: "Global Solutions Ltd",
      text: "Outstanding service and support. They truly understand our business needs and deliver solutions that exceed expectations.",
      rating: 5,
      image: "👨‍💼",
    },
    {
      name: "Emily Rodriguez",
      company: "Creative Agency Pro",
      text: "The best investment we made this year. Their team is responsive, professional, and results-oriented.",
      rating: 5,
      image: "👩‍🔬",
    },
    {
      name: "James Wilson",
      company: "Enterprise Systems Co",
      text: "Exceptional attention to detail and customer support. Highly recommend to any organization looking for reliable solutions.",
      rating: 5,
      image: "👨‍💻",
    },
  ]

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay, testimonials.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setAutoPlay(false)
  }

  return (
    <section className="py-20 sm:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance leading-tight">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance leading-relaxed">
            Don't just take our word for it - hear directly from our satisfied clients about their experiences and
            results.
          </p>
        </div>

        <div className="relative" data-aos="fade-up">
          {/* Testimonial cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 max-w-2xl mx-auto border border-gray-100 hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-5xl">{testimonial.image}</div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-gray-500 font-medium">{testimonial.company}</p>
                      </div>
                    </div>

                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed italic">"{testimonial.text}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={() => {
              setAutoPlay(false)
              setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 z-10 border border-gray-100 hover:border-blue-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors" />
          </button>

          <button
            onClick={() => {
              setAutoPlay(false)
              setCurrentSlide((prev) => (prev + 1) % testimonials.length)
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 z-10 border border-gray-100 hover:border-blue-300"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors" />
          </button>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-blue-600 w-8" : "bg-gray-300 w-3 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentSlide}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
