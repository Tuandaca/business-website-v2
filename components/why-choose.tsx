"use client"

export default function WhyChoose() {
  const reasons = [
    "Premium mechanical switches with durability tested to 50+ million keystrokes",
    "Fully programmable keys with cloud synchronization for your profiles",
    "Award-winning customer support available 24/7 in 15+ languages",
    "Lifetime warranty on mechanical switches and replacement parts",
    "RGB lighting with millions of color combinations and custom effects",
    "Compatible with Windows, Mac, and Linux systems",
  ]

  return (
    <section id="about" className="py-20 sm:py-32 bg-black/50 border-y border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div data-aos="fade-right" className="relative">
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl border-2 border-gradient-to-br from-cyan-400 to-orange-500 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <img src="/gaming-mechanical-keyboard-excellence-professional.jpg" alt="Gaming Excellence" className="w-full h-full object-cover" />
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-orange-500 rounded-2xl blur opacity-20 -z-10" />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div data-aos="fade-up" className="mb-6">
              <span className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 text-sm font-semibold">
                Why Choose Us
              </span>
            </div>

            <h2
              className="text-4xl sm:text-5xl font-bold text-white mb-6 text-balance leading-tight"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              The Choice of <span className="gradient-text">Professionals</span>
            </h2>

            <p
              className="text-lg text-gray-400 mb-8 text-balance leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Trusted by esports teams, content creators, and keyboard enthusiasts worldwide for uncompromising quality
              and performance.
            </p>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4"
                  data-aos="fade-up"
                  data-aos-delay={String(300 + index * 50)}
                >
                  <div className="flex-shrink-0 mt-1">
                    <span className="text-cyan-400 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
