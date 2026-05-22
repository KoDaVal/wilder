"use client"

import React, { useState } from "react"
import { Dock } from "@/components/ui/dock"
import { HeroSection } from "@/components/sections/HeroSection"
import { TrustSection } from "@/components/sections/TrustSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ModalityAndContactSection } from "@/components/sections/ModalityAndContactSection"
import { Footer } from "@/components/sections/Footer"
import { BookingModal } from "@/components/sections/BookingModal"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const navItems = [
    { label: "Inicio", id: "hero" },
    { label: "Servicios", id: "servicios" },
    { label: "Acerca", id: "acerca" },
    { label: "Contacto", id: "contacto" },
  ]

  const handleNav = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen selection:bg-primary/20 selection:text-primary">
      <Dock items={navItems} onAction={handleNav} />
      
      <div id="hero"><HeroSection onBook={() => setIsModalOpen(true)} /></div>
      <TrustSection />
      <div id="servicios"><ServicesSection /></div>
      <div id="acerca"><AboutSection /></div>
      <div id="contacto"><ModalityAndContactSection onBook={() => setIsModalOpen(true)} /></div>
      <Footer />

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
