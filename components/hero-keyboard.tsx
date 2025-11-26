"use client"

export default function HeroKeyboard() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black -z-10" />

      {/* Animated glow orbs */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-orange-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 -z-10 animate-pulse" />
      <div className="absolute -bottom-40 left-20 w-96 h-96 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div data-aos="fade-up" className="mb-6">
              <span className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 text-sm font-semibold">
                Premium Mechanical Keyboards
              </span>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight gradient-text"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              The Ultimate Gaming Experience
            </h1>

            <p
              className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl text-balance leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Precision-engineered mechanical keyboards with premium switches and RGB lighting. Perfect for gamers,
              typists, and enthusiasts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="300">
              <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-lg hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300 flex items-center justify-center gap-2 font-semibold text-base hover:scale-105 transform">
                Shop Collections
                <span>→</span>
              </button>
              <button className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg hover:bg-cyan-400/10 transition-all duration-300 font-semibold text-base flex items-center justify-center gap-2">
                <span>▶</span>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right - Keyboard image showcase */}
          <div data-aos="fade-left" data-aos-delay="200" className="relative">
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl border-2 border-gradient-to-br from-orange-500 via-pink-500 to-cyan-400 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center group">
              <img
                src="/premium-gaming-mechanical-keyboard-with-rgb-lighti.jpg"
                alt="Premium Gaming Mechanical Keyboard"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-pink-500 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300 -z-10" />
            </div>

            {/* Floating stats */}
            <div
              className="absolute -bottom-4 -left-4 bg-black/80 border border-orange-500/30 rounded-xl p-4 backdrop-blur-md"
              data-aos="zoom-in"
              data-aos-delay="400"
            >
              <div className="text-orange-400 font-bold text-lg">500+ Reviews</div>
              <div className="text-gray-400 text-sm">5-Star Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
