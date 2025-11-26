"use client"

import { useState, useEffect } from "react"

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const testimonials = [
    {
      name: "Alex Chen",
      title: "Pro Esports Player",
      text: "The responsiveness and build quality are unmatched. Every keystroke feels precise. Helped me improve my game significantly.",
      rating: 5,
      emoji: "🎮",
    },
    {
      name: "Maya Rodriguez",
      title: "Content Creator",
      text: "Been using it for 6 months straight. The typing experience is absolutely amazing, and the RGB lighting looks incredible on stream.",
      rating: 5,
      emoji: "🎬",
    },
    {
      name: "James Wilson",
      title: "Software Developer",
      text: "Excellent for long coding sessions. The mechanical switches reduce fatigue and the keyboard feels solid as a rock.",
      rating: 5,
      emoji: "💻",
    },
    {
      name: "Sophie Adams",
      title: "Author",
      text: "Finally found a keyboard that matches my writing pace. The tactile feedback is perfect and customer service is outstanding.",
      rating: 5,
      emoji: "📝",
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
    <section className="py-20 sm:py-32 bg-black/50 border-y border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance leading-tight">What Gamers Say</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Join thousands of satisfied customers who've elevated their typing and gaming experience.
          </p>
        </div>

        <div className="relative" data-aos="fade-up">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-8 md:p-12 max-w-2xl mx-auto hover:border-orange-500/30 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-5xl">{testimonial.emoji}</div>
                      <div>
                        <h3 className="font-bold text-white text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-cyan-400 font-medium">{testimonial.title}</p>
                      </div>
                    </div>

                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed italic">"{testimonial.text}"</p>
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
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-orange-500/20 border border-orange-500/50 p-3 rounded-full hover:bg-orange-500/30 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 z-10"
            aria-label="Previous testimonial"
          >
            ◀
          </button>

          <button
            onClick={() => {
              setAutoPlay(false)
              setCurrentSlide((prev) => (prev + 1) % testimonials.length)
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-orange-500/20 border border-orange-500/50 p-3 rounded-full hover:bg-orange-500/30 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 z-10"
            aria-label="Next testimonial"
          >
            ▶
          </button>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-gradient-to-r from-orange-500 to-pink-500 w-8"
                    : "bg-gray-700 w-3 hover:bg-gray-600"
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
