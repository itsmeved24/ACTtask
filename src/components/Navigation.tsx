"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const targetPosition = element.offsetTop - 80
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav className="main-nav fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-3">
                <img src="/assets/act-logo.png" alt="ACT Logo" className="w-10 h-10 object-contain" />
                <div>
                  <h1 className="text-xl font-bold text-gray-900 tracking-tight">ACT</h1>
                  <p className="text-xs text-gray-500 -mt-1 font-medium">Avyukt Core Technology</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <button onClick={() => scrollToSection("home")} className="nav-link">
                Home
              </button>
              <button onClick={() => scrollToSection("solutions")} className="nav-link">
                Solutions
              </button>
              <button onClick={() => scrollToSection("pricing")} className="nav-link">
                Pricing
              </button>
              <button onClick={() => scrollToSection("faqs")} className="nav-link">
                FAQs
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-black hover:bg-gray-800 text-white rounded-full px-6 font-semibold transition-colors duration-200"
              >
                Get in touch
              </Button>
            </div>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={toggleMenu} className="hover:bg-gray-100">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-gray-100">
              <button onClick={() => scrollToSection("home")} className="mobile-nav-link w-full text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("solutions")} className="mobile-nav-link w-full text-left">
                Solutions
              </button>
              <button onClick={() => scrollToSection("pricing")} className="mobile-nav-link w-full text-left">
                Pricing
              </button>
              <button onClick={() => scrollToSection("faqs")} className="mobile-nav-link w-full text-left">
                FAQs
              </button>
              <button onClick={() => scrollToSection("contact")} className="mobile-nav-link w-full text-left">
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
