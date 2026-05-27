"use client"

import React from "react"
import { motion } from "framer-motion"

export const AboutSection = () => {
  return (
    <section id="acerca" className="py-16 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 md:gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
              alt="Psicólogo profesional" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border border-white/20 rounded-[2rem]"></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Acerca de Mí</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-foreground mb-6 md:mb-8">
            12 años acompañando procesos de cambio <span className="text-muted-foreground italic">reales.</span>
          </h2>
          
          <div className="prose prose-lg text-muted-foreground font-medium mb-10">
            <p className="mb-4">
              Soy psicólogo clínico con enfoque cognitivo conductual. He dedicado más de una década a entender cómo nuestros pensamientos moldean nuestra realidad emocional.
            </p>
            <p>
              Mi práctica no se basa en consejos vacíos, sino en herramientas tangibles, estructuradas y basadas en la ciencia que te ayudarán a recuperar el control de tu vida.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {["Licenciatura en Psicología", "Especialidad en TCC", "Psicoterapia Clínica", "Psicología de las Adicciones"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#D26A3A]"></div>
                <span className="text-sm font-semibold text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
