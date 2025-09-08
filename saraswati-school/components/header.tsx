"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Facilities", href: "#facilities" },
    { name: "Academics", href: "#academics" },
    { name: "Leadership", href: "#leadership" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
      >
        <div className="absolute inset-0 bg-[url('/school-building-students.png')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images.jfif-MvMTiCiXMLL8phMryn4j4JDd9pBJLN.jpeg"
                alt="Saraswati Vidya Mandir Logo"
                width={128}
                height={128}
                className="rounded-full object-contain"
                priority
              />
            </div>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-4 text-balance">
              Saraswati Vidya Mandir
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-2">Buxar</p>
            <p className="text-lg md:text-xl text-primary font-medium mb-8">सा विद्या या विमुक्तये</p>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto text-balance">
              Excellence in Education Since 2005 • CBSE Affiliated • Holistic Development
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images.jfif-MvMTiCiXMLL8phMryn4j4JDd9pBJLN.jpeg"
                  alt="SVM Logo"
                  width={40}
                  height={40}
                  className="rounded-full object-contain"
                />
              </div>
              <span className="font-serif text-lg font-semibold text-gray-800">SVM Buxar</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-primary transition-colors duration-200 font-medium"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
