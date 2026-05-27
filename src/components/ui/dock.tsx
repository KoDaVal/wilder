"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const menuContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
}

const menuItemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      damping: 15,
      stiffness: 150,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.2,
    },
  },
}

export const Dock = ({ items, onAction }: { items: { label: string; id: string }[], onAction: (id: string) => void }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop Dock */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-2 p-2 bg-white/70 backdrop-blur-xl border border-white/20 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.05)]"
      >
        <div className="px-4 font-bold text-primary mr-2 tracking-tighter">WJ</div>
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => onAction(item.id)}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {hoveredIndex === i && (
              <motion.div
                layoutId="dock-indicator"
                className="absolute inset-0 bg-muted rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            {item.label}
          </button>
        ))}
      </motion.div>

      {/* Mobile Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 md:hidden flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="font-bold text-xl text-primary tracking-tighter">WJ</div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-primary focus:outline-none">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={menuContainerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {items.map((item) => (
              <motion.button
                key={item.id}
                variants={menuItemVariants}
                onClick={() => {
                  onAction(item.id)
                  setMobileOpen(false)
                }}
                className="text-3xl font-black tracking-tight text-foreground hover:text-primary transition-colors focus:outline-none"
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
