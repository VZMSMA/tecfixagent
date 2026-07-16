"use client"
import { motion } from "framer-motion"
import { MessageSquare } from "lucide-react"

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center justify-center">
      {/* Slow pulsing outer golden halo ring */}
      <div className="absolute w-14 h-14 bg-transparent border border-champagne/40 rounded-full animate-ping-slow pointer-events-none" />

      <motion.a
        href="https://wa.me/524151514485"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact via WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-obsidian border border-champagne/60 rounded-full flex items-center justify-center text-champagne shadow-[0_0_15px_rgba(197,168,128,0.15)] transition-shadow duration-300 hover:shadow-[0_0_25px_rgba(197,168,128,0.3)]"
      >
        <MessageSquare className="w-5 h-5" />
      </motion.a>
    </div>
  )
}
