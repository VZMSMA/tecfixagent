"use client"
import { motion } from "framer-motion"
import { useLanguageStore } from "@/lib/store"

export default function ServicesGrid() {
  const { t } = useLanguageStore()
  const services = t("services")

  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-36 container mx-auto px-6 bg-obsidian/40 relative z-10">
      <h2 className="font-display text-3xl md:text-4xl text-alabaster uppercase tracking-[0.15em] mb-20 text-center text-balance">
        {t("servicesTitle")}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative border-l border-zinc-800/30 pl-8 py-6 transition-colors duration-[700ms] ease-whisper hover:bg-zinc-900/10"
          >
            <h3 className="font-display text-lg text-alabaster uppercase tracking-wider mb-4 relative inline-block">
              {service.title}
              {/* Sliding Gold Accent Line */}
              <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-champagne transition-all duration-700 ease-whisper group-hover:w-full group-hover:left-0" />
            </h3>
            <p className="font-body text-slate-muted text-sm leading-relaxed mt-2">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
