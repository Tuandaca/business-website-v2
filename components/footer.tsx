"use client"

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Shop: ["All Keyboards", "Featured Models", "Switches", "Accessories"],
    Support: ["FAQ", "Warranty", "Returns", "Contact Us"],
    Company: ["About Us", "Blog", "Careers", "Press"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "License"],
  }

  const socialLinks = [
    { icon: "f", label: "Facebook" },
    { icon: "𝕏", label: "Twitter" },
    { icon: "in", label: "LinkedIn" },
    { icon: "📷", label: "Instagram" },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-black text-gray-300 py-16 border-t border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1" data-aos="fade-up">
            <div className="flex items-center gap-2 text-2xl font-bold text-white mb-4 hover:text-orange-400 transition-colors duration-300 group">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg group-hover:shadow-lg group-hover:shadow-orange-500/50 transition-all duration-300">
                <span className="text-white text-lg">⚡</span>
              </div>
              <span>MechPro</span>
              <span className="text-cyan-400">.</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Premium mechanical keyboards engineered for gamers, typists, and enthusiasts worldwide. Experience the
              ultimate in precision and performance.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition-all duration-300 hover:scale-125 transform"
                  aria-label={social.label}
                >
                  <span className="text-xl">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={category} data-aos="fade-up" data-aos-delay={String((index + 1) * 100)}>
              <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm hover:translate-x-1 transform inline-block"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-6">
          <p>&copy; {currentYear} MechPro. All rights reserved.</p>
          <p>
            Crafted with <span className="text-orange-500">⌨️</span> by{" "}
            <span className="text-gray-300">MechPro Team</span>
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 bg-orange-500/20 border border-orange-500/50 hover:bg-orange-500/30 hover:shadow-lg hover:shadow-orange-500/50 rounded-full transition-all duration-300 hover:scale-110 transform"
            aria-label="Scroll to top"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
