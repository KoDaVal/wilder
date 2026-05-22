"use client"

import React, { useEffect, useState } from "react"
import { motion, useMotionTemplate, useMotionValue } from "framer-motion"

export const HeroRadialGradient = ({ children }: { children: React.ReactNode }) => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      mouseX.set(clientX)
      mouseY.set(clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mouseX, mouseY])

  const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(26,38,52,0.03), transparent 80%)`

  return (
    <div className="relative overflow-hidden bg-background">
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
