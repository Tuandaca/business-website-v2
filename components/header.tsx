"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Models", href: "#models" },
    { name: "Switches", href: "#switches" },
    { name: "Collections", href: "#collections" },
    { name: "About", href: "#about" },
  ]

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 shadow-lg border-b border-orange-500/20 backdrop-blur-md"
          : "bg-black/50 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-2 text-2xl font-bold group">
          <div className="p-2 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg group-hover:shadow-lg group-hover:shadow-orange-500/50 transition-all duration-300">
            <span className="text-white text-lg">⚡</span>
          </div>
          <span className="text-white">MechPro</span>
          <span className="text-cyan-400">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium text-sm"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <button className="hidden md:block bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 font-semibold text-sm hover:scale-105 transform">
          Shop Now
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/90 border-t border-orange-500/20 p-4 space-y-3 backdrop-blur-md">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-gray-300 hover:text-cyan-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 font-semibold mt-4">
            Shop Now
          </button>
        </div>
      )}
    </header>
  )
}
