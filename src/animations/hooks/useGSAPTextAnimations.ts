"use client"

import { useEffect, useRef } from "react"

export function useGSAPTextAnimations() {
  const gsapRef = useRef<any>(null)
  const ScrollTriggerRef = useRef<any>(null)
  const SplitTextRef = useRef<any>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        const { gsap } = await import("gsap")
        const { ScrollTrigger } = await import("gsap/ScrollTrigger")
        const { SplitText } = await import("gsap/SplitText")

        gsap.registerPlugin(ScrollTrigger, SplitText)

        gsapRef.current = gsap
        ScrollTriggerRef.current = ScrollTrigger
        SplitTextRef.current = SplitText

        return { gsap, ScrollTrigger, SplitText }
      } catch (error) {
        console.warn("GSAP modules not available, falling back to CSS animations")
        return null
      }
    }

    loadGSAP()

    return () => {
      if (ScrollTriggerRef.current) {
        ScrollTriggerRef.current.killAll()
      }
    }
  }, [])

  return {
    gsap: gsapRef.current,
    ScrollTrigger: ScrollTriggerRef.current,
    SplitText: SplitTextRef.current,
  }
}
