"use client"

export default function FeaturedModels() {
  const models = [
    {
      name: "Pro X RGB",
      price: "$189",
      switches: "Mechanical Cherry MX",
      features: ["104 Keys", "RGB Backlighting", "Programmable", "USB-C"],
      rating: 4.9,
      badge: "Best Seller",
      image: "mechanical keyboard RGB cherry MX switches professional gaming",
    },
    {
      name: "Compact Elite",
      price: "$149",
      switches: "Gateron Black Switches",
      features: ["87 Keys", "Wireless", "USB-C", "30hr Battery"],
      rating: 4.8,
      badge: "Most Compact",
      image: "compact mechanical keyboard wireless 87 keys minimalist",
    },
    {
      name: "Ultimate Gaming",
      price: "$229",
      switches: "Optical Switches",
      features: ["Mechanical", "Tournament Mode", "Macro Keys", "Wireless"],
      rating: 5.0,
      badge: "Premium Choice",
      image: "ultimate gaming keyboard optical switches macro keys RGB",
    },
  ]

  return (
    <section id="models" className="py-20 sm:py-32 bg-black/50 border-y border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance leading-tight">
            Featured <span className="gradient-text">Models</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Handpicked keyboards engineered for performance, comfort, and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {models.map((model, index) => (
            <div key={index} className="relative group" data-aos="fade-up" data-aos-delay={String(index * 100)}>
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300" />

              <div className="relative p-8 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 group-hover:border-orange-500/30 transition-all duration-300 h-full">
                {/* Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-400 text-xs font-bold">
                  {model.badge}
                </div>

                <div className="mb-6 h-40 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={`/.jpg?height=160&width=280&query=${model.image}`}
                    alt={model.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                  {model.name}
                </h3>

                <p className="text-cyan-400 text-sm font-semibold mb-4">{model.switches}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm">{model.rating}</span>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {model.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                      <span className="text-cyan-400">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                    {model.price}
                  </span>
                  <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 font-semibold text-sm">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
