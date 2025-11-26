"use client"

export default function Collections() {
  const collections = [
    {
      name: "Ultimate Gaming",
      description: "High-performance keyboards designed for competitive gaming",
      image: "gaming mechanical keyboard with RGB lighting and macro keys professional esports",
      color: "from-red-500 to-orange-500",
    },
    {
      name: "Professional Typing",
      description: "Premium mechanical keyboards for content creators and writers",
      image: "mechanical keyboard for typing professionals minimalist design quieter switches",
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "Minimalist Design",
      description: "Clean, elegant keyboards perfect for any workspace",
      image: "minimalist mechanical keyboard clean white or black design aesthetic",
      color: "from-gray-400 to-gray-600",
    },
    {
      name: "RGB Enthusiast",
      description: "Full customizable RGB lighting with stunning effects",
      image: "mechanical keyboard full RGB lighting multi-color custom effects gaming setup",
      color: "from-pink-500 to-purple-500",
    },
  ]

  return (
    <section id="collections" className="py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance leading-tight">Collections</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Explore our curated collections designed for different needs and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={String(index * 100)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
              />

              <img
                src={`/.jpg?height=224&width=512&query=${collection.image}`}
                alt={collection.name}
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-300"
              />

              <div className="relative p-12 flex flex-col justify-between h-56 rounded-2xl border border-gray-800 group-hover:border-orange-500/30 transition-all duration-300 overflow-hidden bg-black/60 backdrop-blur-sm">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300">
                    {collection.name}
                  </h3>
                  <p className="text-gray-400 text-lg">{collection.description}</p>
                </div>

                <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-br from-white/5 to-transparent rounded-full group-hover:scale-150 transition-transform duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
