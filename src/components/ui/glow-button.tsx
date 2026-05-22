"use client"

import React, { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface GlowingButtonProps {
  onClick?: () => void
  text: string
  glowColor?: string
  textColor?: string
  backgroundColor?: string
  className?: string
}

export const EnhancedGlowingButton = ({
  onClick,
  text,
  glowColor = "#FFAA81",
  textColor = "black",
  backgroundColor = "#F4F4F5",
  className
}: GlowingButtonProps) => {
  const [isHovering, setIsHovering] = useState(false)
  const [glowPosition, setGlowPosition] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!buttonRef.current || !isHovering) return
      const rect = buttonRef.current.getBoundingClientRect()
      const x = event.clientX - rect.left
      const buttonWidth = rect.width
      const percentage = (x / buttonWidth) * 100
      setGlowPosition(percentage)
    }

    if (isHovering) {
      window.addEventListener("mousemove", handleMouseMove)
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isHovering])

  return (
    <div className={cn("relative inline-flex items-center z-10", className)}>
      <button
        ref={buttonRef}
        onClick={onClick}
        className="transition-all duration-200 uppercase font-bold flex items-center justify-center h-12 text-sm relative z-10 overflow-hidden rounded-full border border-primary/10 space-x-2 px-8 bg-gradient-to-br from-background to-muted shadow-sm hover:shadow-md"
        style={{ backgroundColor }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div
          className="absolute -z-10 flex w-[204px] items-center justify-center pointer-events-none"
          style={{
            transform: `translateX(calc(${glowPosition}% - 102px)) translateZ(0px)`,
            opacity: isHovering ? 1 : 0,
            transition: "opacity 0.2s ease-in-out, transform 0.1s ease-out",
          }}
        >
          <div
            className="absolute top-1/2 h-[121px] w-[121px] -translate-y-1/2"
            style={{
              background: `radial-gradient(50% 50% at 50% 50%, #FFFFF5 3.5%, ${glowColor} 26.5%, #FFDA9F 37.5%, rgba(255,170,129,0.50) 49%, rgba(210,106,58,0.00) 92.5%)`,
            }}
          ></div>
          <div
            className="absolute top-1/2 h-[103px] w-[204px] -translate-y-1/2 blur-[5px]"
            style={{
              background: `radial-gradient(43.3% 44.23% at 50% 49.51%, #FFFFF7 29%, #FFFACD 48.5%, #F4D2BF 60.71%, rgba(214,211,210,0.00) 100%)`,
            }}
          ></div>
        </div>
        <span style={{ color: textColor }}>{text}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 17 9"
          className="h-[10px] w-[17px] ml-2"
          style={{ color: textColor }}
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
            clipRule="evenodd"
          ></path>
        </svg>
      </button>
    </div>
  )
}
