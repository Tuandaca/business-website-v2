"use client"

export default function About() {
  const stats = [
    { number: "500+", label: "Clients Worldwide" },
    { number: "12+", label: "Years Experience" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" },
  ]

  return (
    <section id="about" className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance leading-tight">
            About Our Company
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance leading-relaxed">
            We are a team of passionate professionals dedicated to delivering exceptional results and transforming
            businesses through innovation and strategic partnership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl text-center hover:shadow-lg transition-all duration-300 hover:bg-blue-50 hover:scale-105 transform cursor-default border border-gray-200 hover:border-blue-300"
              data-aos="fade-up"
              data-aos-delay={String(index * 100)}
            >
              <div className="text-5xl font-bold text-blue-600 mb-3">{stat.number}</div>
              <p className="text-gray-700 font-semibold text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
