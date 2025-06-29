"use client"

import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

interface AnimatedButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
}

export default function AnimatedButton({ children, onClick, className = "" }: AnimatedButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        group relative inline-flex items-center justify-center
        px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-semibold text-white
        bg-black rounded-full
        overflow-hidden
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-2xl
        active:scale-95
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-black to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />

      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>

      <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-active:scale-100 transition-transform duration-200" />
    </button>
  )
}
