"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar, Send } from "lucide-react"

export const BookingModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [formData, setFormData] = useState({ name: "", service: "", date: "", time: "" })
  const [attempted, setAttempted] = useState(false)

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setAttempted(true)
    if (formData.name && formData.service && formData.date && formData.time) {
      const msg = `Hola, soy ${formData.name}. Quiero agendar una cita de ${formData.service} para el ${formData.date} a las ${formData.time}.`
      window.open(`https://wa.me/528116032953?text=${encodeURIComponent(msg)}`, "_blank")
      onClose()
    }
  }

  const validDates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + 1)
    if ([1, 2, 3, 5].includes(d.getDay())) {
      return { val: d.toISOString().split("T")[0], label: d.toLocaleDateString("es-MX", { weekday: "short", day: "numeric", month: "short" }) }
    }
    return null
  }).filter(Boolean) as { val: string, label: string }[]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] md:max-h-[85vh] flex flex-col"
          >
            <div className="p-4 md:p-6 border-b border-border flex justify-between items-center bg-muted/50 shrink-0">
              <h3 className="font-bold tracking-tight text-base md:text-lg flex items-center gap-2">
                <Calendar className="text-[#D26A3A]" size={18} /> Agendar Consulta
              </h3>
              <button onClick={onClose} className="p-2 bg-white rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                <X size={16} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4 md:space-y-6 overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Nombre Completo</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-muted border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 outline-none transition-colors"
                  placeholder="Tu nombre..."
                />
                {attempted && !formData.name && <span className="text-red-500 text-xs mt-1 block">Requerido</span>}
              </div>

              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Servicio</label>
                <select 
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-muted border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 outline-none transition-colors appearance-none"
                >
                  <option value="" disabled>Seleccionar...</option>
                  <option value="Terapia Individual">Terapia Individual</option>
                  <option value="Terapia de Pareja">Terapia de Pareja</option>
                  <option value="Terapia Familiar">Terapia Familiar</option>
                </select>
                {attempted && !formData.service && <span className="text-red-500 text-xs mt-1 block">Requerido</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Fecha</label>
                  <select 
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-muted border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 outline-none transition-colors appearance-none"
                  >
                    <option value="" disabled>Seleccionar...</option>
                    {validDates.map(d => <option key={d.val} value={d.val}>{d.label}</option>)}
                  </select>
                  {attempted && !formData.date && <span className="text-red-500 text-xs mt-1 block">Requerido</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Hora</label>
                  <select 
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-muted border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 outline-none transition-colors appearance-none"
                  >
                    <option value="" disabled>Seleccionar...</option>
                    <option value="09:00">09:00 am</option>
                    <option value="12:00">12:00 pm</option>
                    <option value="16:00">04:00 pm</option>
                    <option value="18:00">06:00 pm</option>
                  </select>
                  {attempted && !formData.time && <span className="text-red-500 text-xs mt-1 block">Requerido</span>}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:bg-primary/90 transition-colors mt-8"
              >
                Confirmar por WhatsApp <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
