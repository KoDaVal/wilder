"use client"

import React from "react"

export const Footer = () => {
  return (
    <footer className="py-8 px-6 bg-background border-t border-border text-center">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-bold text-xl text-primary tracking-tighter">WJ</div>
        <p className="text-sm text-muted-foreground font-medium">
          © {new Date().getFullYear()} Psicólogo Wilder J. Todos los derechos reservados.
        </p>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
          Desarrollado por Efyb
        </p>
      </div>
    </footer>
  )
}
