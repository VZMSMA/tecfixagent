"use client"
import { motion } from "framer-motion"
import { useLanguageStore } from "@/lib/store"
import { ArrowRight, MessageCircle } from "lucide-react"

export default function Hero() {
  const { t } = useLanguageStore()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center py-36 md:py-48">
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light uppercase tracking-[0.15em] text-alabaster mb-8 max-w-5xl mx-auto leading-tight text-balance">
            {t("heroTitle")}
          </h1>
          <p className="font-body text-slate-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 text-pretty">
            {t("heroParagraph")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Interactive Cursor Shine Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-sm border border-champagne/30 text-champagne font-display tracking-widest text-sm uppercase transition-all duration-[700ms] ease-whisper hover:border-champagne"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-champagne/15 to-transparent transition-transform duration-1000 ease-whisper" />
              <span className="relative flex items-center gap-3">
                {t("ctaPrimary")} <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            {/* WhatsApp Link */}
            <motion.a
              href="https://wa.me/524151514485"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 text-slate-muted hover:text-alabaster font-body text-sm uppercase tracking-widest transition-colors duration-[700ms] ease-whisper flex items-center gap-3"
            >
              <MessageCircle className="w-4 h-4" />
              {t("ctaSecondary")}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
