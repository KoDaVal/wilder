"use client"

import React from "react"
import { ExpandableCard } from "../ui/expandable-card"
import { motion } from "framer-motion"
import { Brain, Heart, Users, Shield, Zap, Target } from "lucide-react"

export const ServicesSection = () => {
  const services = [
    {
      title: "Terapia Individual",
      subtitle: "Proceso Personalizado",
      description: "Acompañamiento clínico para adultos y adolescentes. Nos enfocamos en comprender tus patrones de pensamiento, identificar creencias limitantes y desarrollar herramientas prácticas para transformar tu experiencia emocional diaria mediante enfoques basados en evidencia.",
      icon: <Brain size={32} />
    },
    {
      title: "Terapia de Pareja",
      subtitle: "Vínculos Sanos",
      description: "Espacio seguro para fortalecer la relación. Trabajamos en estrategias de comunicación asertiva, resolución de conflictos, reconstrucción de la confianza y el entendimiento mutuo para crear dinámicas más saludables.",
      icon: <Heart size={32} />
    },
    {
      title: "Terapia Familiar",
      subtitle: "Intervención Sistémica",
      description: "Abordaje integral de la dinámica familiar. Orientado a mejorar la comunicación, establecer límites sanos, resolver conflictos intergeneracionales y fortalecer los lazos afectivos entre todos los miembros.",
      icon: <Users size={32} />
    },
    {
      title: "Psicología para Adolescentes",
      subtitle: "Transición y Desarrollo",
      description: "Acompañamiento especializado en una etapa crítica. Enfoque en la gestión emocional, construcción de identidad, manejo de ansiedad académica/social y prevención de conductas de riesgo.",
      icon: <Shield size={32} />
    },
    {
      title: "Coaching Psicológico",
      subtitle: "Desarrollo de Habilidades",
      description: "Proceso estructurado orientado a la acción y resultados. Ideal para toma de decisiones complejas, transiciones de carrera, desarrollo de liderazgo y superación de bloqueos específicos.",
      icon: <Zap size={32} />
    },
    {
      title: "Evaluación Psicológica",
      subtitle: "Diagnóstico Clínico",
      description: "Valoración integral mediante pruebas estandarizadas y entrevistas clínicas para identificar áreas de oportunidad, perfiles cognitivos y establecer planes de intervención precisos.",
      icon: <Target size={32} />
    }
  ]

  return (
    <section id="servicios" className="py-16 md:py-32 px-4 md:px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Especialidades</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-foreground">Servicios Profesionales</h2>
          <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">Intervenciones basadas en evidencia científica, adaptadas a tus necesidades para promover un cambio real y duradero.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ExpandableCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
