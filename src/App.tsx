"use client"

import Navigation from "./components/Navigation"
import Hero from "./components/Hero"
import Introduction from "./components/Introduction"
import Solutions from "./components/Solutions"
import Pricing from "./components/Pricing"
import FAQ from "./components/FAQ"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ScrollAnimations from "./animations/ScrollAnimations"
import TextRevealAnimations from "./animations/TextRevealAnimations"
import "./styles/components.css"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-mona">
      <ScrollAnimations />
      <TextRevealAnimations />
      <Navigation />
      <Hero />
      <Introduction />
      <Solutions />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
