"use client"

import { useEffect } from "react"

export default function ScrollAnimations() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(
      ".hero-content, .section-title, .section-description, .animate-card",
    )

    animatedElements.forEach((el) => {
      el.classList.add("fade-in-up")
      observer.observe(el)
    })

    const handleScroll = () => {
      const nav = document.querySelector(".main-nav")
      if (nav) {
        if (window.scrollY > 80) {
          nav.classList.add("scrolled")
        } else {
          nav.classList.remove("scrolled")
        }
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return null
}
