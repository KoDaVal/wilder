"use client"

import React from "react"
import { motion } from "framer-motion"
import { HeroRadialGradient } from "../ui/hero-radial-gradient"
import { TextAnimate } from "../ui/text-animate"
import { EnhancedGlowingButton } from "../ui/glow-button"
import { ArrowRight } from "lucide-react"

export const HeroSection = ({ onBook }: { onBook: () => void }) => {
  return (
    <HeroRadialGradient>
      <section className="relative min-h-screen flex flex-col justify-center w-full z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image & Overlay */}
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
            alt="Consultorio cálido y tranquilo" 
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background backdrop-blur-[2px] z-0"></div>
        </motion.div>
        
        <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-6 w-full max-w-5xl mx-auto pt-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 border border-white/20 mb-8 shadow-xl"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#FFAA81] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-white/90">Terapia Cognitivo Conductual</span>
            </motion.div>

            <TextAnimate 
              text="También está bien, no estar bien." 
              type="whipInUp" 
              className="text-4xl sm:text-5xl md:text-7xl lg:text-[85px] font-black tracking-tighter leading-[1.05] mb-8 text-white drop-shadow-md"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-2xl text-white/80 max-w-2xl mb-12 leading-relaxed font-medium"
            >
              Acompañamiento profesional interactivo para comprender y transformar tu experiencia emocional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <EnhancedGlowingButton 
                text="Agendar Cita Ahora" 
                onClick={onBook} 
                glowColor="#D26A3A" 
                textColor="black"
                backgroundColor="white"
                className="scale-110"
              />
              <a 
                href="#servicios" 
                className="inline-flex items-center justify-center h-12 px-8 rounded-full text-sm font-bold bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors group shadow-sm"
              >
                Conocer Servicios 
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
      </section>
    </HeroRadialGradient>
  )
}
