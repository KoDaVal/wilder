"use client"

import React from "react"
import { motion } from "framer-motion"
import { MinimalCard } from "../ui/minimal-card"

export const TrustSection = () => {
  return (
    <section className="py-16 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20 max-w-3xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-foreground mb-6">
            ¿Miedo a ser juzgado? <span className="text-muted-foreground block mt-2">Aquí no ocurrirá.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">Un espacio diseñado para tu seguridad emocional, fundamentado en tres pilares inquebrantables.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <MinimalCard 
            number="01" 
            title="Seguridad" 
            description="Ambiente libre de juicios, basado en la escucha empática y la validación de tus emociones." 
          />
          <MinimalCard 
            number="02" 
            title="Experiencia" 
            description="12 años de trayectoria clínica garantizan un abordaje profesional, estructurado y eficaz." 
          />
          <MinimalCard 
            number="03" 
            title="Confidencialidad" 
            description="Resguardo absoluto de tu privacidad. Todo lo que compartes permanece estrictamente protegido." 
          />
        </div>
      </div>
    </section>
  )
}
