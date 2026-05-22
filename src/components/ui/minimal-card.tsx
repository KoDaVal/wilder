"use client"

import React from "react"
import { motion } from "framer-motion"

interface MinimalCardProps {
  title: string
  description: string
  number: string
}

export const MinimalCard = ({ title, description, number }: MinimalCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-white border border-border p-8 rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-500"
    >
      <div className="absolute top-0 right-0 p-8 text-8xl font-black text-muted/50 group-hover:text-primary/5 transition-colors duration-500 pointer-events-none select-none z-0">
        {number}
      </div>
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-foreground mb-4 tracking-tight">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}
