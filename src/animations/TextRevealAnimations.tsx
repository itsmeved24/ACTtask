"use client"

import { useEffect } from "react"
import { useGSAPTextAnimations } from "./hooks/useGSAPTextAnimations"

export default function TextRevealAnimations() {
  const { gsap, ScrollTrigger, SplitText } = useGSAPTextAnimations()

  useEffect(() => {
    if (!gsap || !ScrollTrigger || !SplitText) return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const initTextAnimations = () => {
      const heroTitle = document.querySelector(".hero-title")
      if (heroTitle) {
        const heroSplit = new SplitText(heroTitle, { type: "lines", linesClass: "line-child" })
        const heroParent = new SplitText(heroTitle, { type: "lines", linesClass: "line-parent" })

        gsap.set(heroSplit.lines, { y: 100, opacity: 0 })

        gsap.to(heroSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.3,
          scrollTrigger: {
            trigger: heroTitle,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(heroSplit.lines, { y: 100, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(heroSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                stagger: 0.1,
              })
            },
          },
        })
      }

      const heroDescription = document.querySelector(".hero-description")
      if (heroDescription) {
        const descSplit = new SplitText(heroDescription, { type: "lines", linesClass: "line-child" })
        const descParent = new SplitText(heroDescription, { type: "lines", linesClass: "line-parent" })

        gsap.set(descSplit.lines, { y: 50, opacity: 0 })

        gsap.to(descSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
          delay: 0.8,
          scrollTrigger: {
            trigger: heroDescription,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(descSplit.lines, { y: 50, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(descSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.05,
              })
            },
          },
        })
      }

      const sectionTitles = document.querySelectorAll(".section-title")
      sectionTitles.forEach((title) => {
        const titleSplit = new SplitText(title, { type: "lines", linesClass: "line-child" })
        const titleParent = new SplitText(title, { type: "lines", linesClass: "line-parent" })

        gsap.set(titleSplit.lines, { y: 80, opacity: 0 })

        gsap.to(titleSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: title,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(titleSplit.lines, { y: 80, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(titleSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                stagger: 0.08,
              })
            },
          },
        })
      })

      const sectionDescriptions = document.querySelectorAll(".section-description")
      sectionDescriptions.forEach((desc) => {
        const descSplit = new SplitText(desc, { type: "lines", linesClass: "line-child" })
        const descParent = new SplitText(desc, { type: "lines", linesClass: "line-parent" })

        gsap.set(descSplit.lines, { y: 40, opacity: 0 })

        gsap.to(descSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: desc,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(descSplit.lines, { y: 40, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(descSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.04,
              })
            },
          },
        })
      })

      const solutionTitles = document.querySelectorAll(".solution-title")
      solutionTitles.forEach((title, index) => {
        const titleSplit = new SplitText(title, { type: "lines", linesClass: "line-child" })
        const titleParent = new SplitText(title, { type: "lines", linesClass: "line-parent" })

        gsap.set(titleSplit.lines, { y: 60, opacity: 0 })

        gsap.to(titleSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: title,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(titleSplit.lines, { y: 60, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(titleSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.05,
              })
            },
          },
        })
      })

      const solutionDescriptions = document.querySelectorAll(".solution-description")
      solutionDescriptions.forEach((desc, index) => {
        const descSplit = new SplitText(desc, { type: "lines", linesClass: "line-child" })
        const descParent = new SplitText(desc, { type: "lines", linesClass: "line-parent" })

        gsap.set(descSplit.lines, { y: 30, opacity: 0 })

        gsap.to(descSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.03,
          delay: index * 0.1 + 0.2,
          scrollTrigger: {
            trigger: desc,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(descSplit.lines, { y: 30, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(descSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
                stagger: 0.03,
              })
            },
          },
        })
      })

      const pricingTitles = document.querySelectorAll(".pricing-price")
      pricingTitles.forEach((title, index) => {
        const titleSplit = new SplitText(title, { type: "chars", charsClass: "char-child" })

        gsap.set(titleSplit.chars, { y: 50, opacity: 0, rotationX: 90 })

        gsap.to(titleSplit.chars, {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
          stagger: 0.02,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: title,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(titleSplit.chars, { y: 50, opacity: 0, rotationX: 90 })
            },
            onEnterBack: () => {
              gsap.to(titleSplit.chars, {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 0.6,
                ease: "back.out(1.7)",
                stagger: 0.02,
              })
            },
          },
        })
      })

      const contactTitle = document.querySelector(".contact-form-title")
      if (contactTitle) {
        const contactSplit = new SplitText(contactTitle, { type: "lines", linesClass: "line-child" })
        const contactParent = new SplitText(contactTitle, { type: "lines", linesClass: "line-parent" })

        gsap.set(contactSplit.lines, { y: 60, opacity: 0 })

        gsap.to(contactSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: contactTitle,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(contactSplit.lines, { y: 60, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(contactSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.05,
              })
            },
          },
        })
      }

      const faqQuestions = document.querySelectorAll(".accordion-trigger")
      faqQuestions.forEach((question, index) => {
        const questionSplit = new SplitText(question, { type: "words", wordsClass: "word-child" })

        gsap.set(questionSplit.words, { y: 20, opacity: 0 })

        gsap.to(questionSplit.words, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.02,
          delay: index * 0.05,
          scrollTrigger: {
            trigger: question,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(questionSplit.words, { y: 20, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(questionSplit.words, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power2.out",
                stagger: 0.02,
              })
            },
          },
        })
      })

      const introText = document.querySelector(".intro-text")
      if (introText) {
        const introSplit = new SplitText(introText, { type: "lines", linesClass: "line-child" })
        const introParent = new SplitText(introText, { type: "lines", linesClass: "line-parent" })

        gsap.set(introSplit.lines, { y: 40, opacity: 0 })

        gsap.to(introSplit.lines, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: introText,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reset",
            onLeave: () => {
              gsap.set(introSplit.lines, { y: 40, opacity: 0 })
            },
            onEnterBack: () => {
              gsap.to(introSplit.lines, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.04,
              })
            },
          },
        })
      }
    }

    const timer = setTimeout(initTextAnimations, 100)

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [gsap, ScrollTrigger, SplitText])

  return null
}
