"use client"

import React from "react"
import { motion } from "framer-motion"
import { EnhancedGlowingButton } from "../ui/glow-button"
import { MapPin, Video, Mail, ArrowRight } from "lucide-react"

export const ModalityAndContactSection = ({ onBook }: { onBook: () => void }) => {
  return (
    <section id="contacto" className="py-16 md:py-32 px-4 md:px-6 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D26A3A] rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-20 relative z-10">
        <div>
          <span className="text-[#FFAA81] font-bold tracking-widest uppercase text-sm mb-4 block">Modalidad & Horarios</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-6 md:mb-8">
            Encuentra el espacio perfecto para ti.
          </h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-2xl"><MapPin className="text-[#FFAA81]" /></div>
              <div>
                <h3 className="text-xl font-bold mb-1">Presencial</h3>
                <p className="text-white/60">Arriaga, Chiapas. Ambiente seguro y privado.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-2xl"><Video className="text-[#FFAA81]" /></div>
              <div>
                <h3 className="text-xl font-bold mb-1">En Línea</h3>
                <p className="text-white/60">Vía Zoom, Google Meet o videollamada desde cualquier lugar.</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm">
            <h4 className="font-bold text-lg mb-4 text-[#FFAA81]">Horarios de Atención</h4>
            <p className="text-white/80 font-medium text-lg">Lunes · Martes · Miércoles · Viernes</p>
            <p className="text-white/60 mt-2">9:00 am – 2:00 pm | 4:00 pm – 7:00 pm</p>
          </div>
        </div>

        <div className="flex flex-col justify-center mt-10 lg:mt-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-6 md:mb-8">
            Da el primer paso.
          </h2>
          <p className="text-lg md:text-xl text-white/60 mb-8 md:mb-10 font-medium">
            Contactar a un profesional es la decisión más valiente e inteligente que puedes tomar por ti mismo.
          </p>

          <div className="flex flex-col gap-4">
            <EnhancedGlowingButton 
              text="Agendar Cita por WhatsApp" 
              onClick={onBook} 
              glowColor="#D26A3A" 
              className="mb-4 self-start"
            />
            
            <a href="mailto:psic.wilderj@outlook.com" className="group flex items-center justify-between p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                <Mail className="text-white/60 shrink-0" />
                <span className="font-bold text-sm sm:text-base truncate">psic.wilderj@outlook.com</span>
              </div>
              <ArrowRight className="text-white/40 group-hover:text-white transition-colors shrink-0 ml-2" />
            </a>
            
            <a href="https://instagram.com/wilder_J7" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60 shrink-0"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="font-bold text-sm sm:text-base truncate">@wilder_J7</span>
              </div>
              <ArrowRight className="text-white/40 group-hover:text-white transition-colors shrink-0 ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
