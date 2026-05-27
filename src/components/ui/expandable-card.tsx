"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface ExpandableCardProps {
  title: string
  subtitle: string
  description: string
  icon?: React.ReactNode
}

export const ExpandableCard = ({ title, subtitle, description, icon }: ExpandableCardProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const layoutId = React.useId()

  return (
    <>
      <motion.div
        layoutId={`card-${layoutId}`}
        onClick={() => setIsOpen(true)}
        className="cursor-pointer bg-white border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col group"
      >
        <motion.div layoutId={`icon-${layoutId}`} className="mb-6 text-primary/50 group-hover:text-primary transition-colors">
          {icon}
        </motion.div>
        <motion.h3 layoutId={`title-${layoutId}`} className="text-2xl font-bold text-foreground mb-2 tracking-tight">
          {title}
        </motion.h3>
        <motion.p layoutId={`subtitle-${layoutId}`} className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          {subtitle}
        </motion.p>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`card-${layoutId}`}
              className="relative w-full max-w-2xl bg-white border border-border rounded-[2rem] shadow-2xl overflow-y-auto z-10 flex flex-col max-h-[90vh] md:max-h-[85vh]"
            >
              <div className="p-6 sm:p-8 md:p-12 relative">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-6 right-6 md:top-8 md:right-8 p-2 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-white transition-colors z-20"
                >
                  <X size={20} />
                </button>
                <motion.div layoutId={`icon-${layoutId}`} className="mb-6 text-primary">
                  {icon}
                </motion.div>
                <motion.h3 layoutId={`title-${layoutId}`} className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight pr-10">
                  {title}
                </motion.h3>
                <motion.p layoutId={`subtitle-${layoutId}`} className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-widest mb-6 md:mb-8">
                  {subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 }}
                  className="text-base sm:text-lg text-foreground/80 leading-relaxed"
                >
                  {description}
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
