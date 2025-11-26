"use client"

export default function SwitchTypes() {
  const switches = [
    {
      name: "Linear Red",
      type: "Smooth & Fast",
      icon: "⚡",
      description: "Perfect for gaming with minimal tactile feedback for maximum speed.",
      color: "from-red-500 to-pink-500",
    },
    {
      name: "Tactile Brown",
      type: "Balanced",
      icon: "◐",
      description: "Ideal for typing with balanced feedback and moderate actuation force.",
      color: "from-amber-600 to-orange-500",
    },
    {
      name: "Clicky Blue",
      type: "Audible Feedback",
      icon: "🔔",
      description: "Satisfying click sound with pronounced tactile bump for typists.",
      color: "from-blue-500 to-cyan-400",
    },
  ]

  return (
    <section id="switches" className="py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance leading-tight">
            Switch <span className="gradient-text">Types</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Choose the perfect switch type for your typing style and gaming needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {switches.map((switchType, index) => (
            <div key={index} className="group" data-aos="fade-up" data-aos-delay={String(index * 100)}>
              <div className="relative p-8 rounded-2xl border border-gray-800 group-hover:border-cyan-400/50 transition-all duration-300 h-full overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${switchType.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div
                  className={`mb-6 p-4 bg-gradient-to-br ${switchType.color} w-fit rounded-xl group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 transform`}
                >
                  <span className="text-white text-2xl">{switchType.icon}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                  {switchType.name}
                </h3>

                <p className="text-sm text-cyan-400 font-semibold mb-4">{switchType.type}</p>

                <p className="text-gray-300 leading-relaxed">{switchType.description}</p>

                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
