"use client"
import { motion } from "framer-motion"
import { useLanguageStore } from "@/lib/store"
import { ArrowUpRight } from "lucide-react"

export default function CaseStudy() {
  const { t } = useLanguageStore()

  return (
    <section id="work" className="scroll-mt-24 relative min-h-[85vh] flex items-center overflow-hidden py-24 md:py-36 bg-obsidian border-t border-zinc-950">
      {/* Cinematic Background Image with Dark Gold Duotone Mask */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0.2 }}
          whileInView={{ scale: 1.0, opacity: 0.35 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          src="/casa-mision.png"
          alt="Casa Misión de San Miguel, a luxury boutique hotel"
          className="w-full h-full object-cover"
        />
        {/* Cinematic light transition vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian" />
      </div>

      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center gap-8"
        >
          <span className="font-display text-champagne text-xs tracking-[0.25em] uppercase font-medium">
            {t("caseStudyHeader")}
          </span>

          <h3 className="font-display text-3xl md:text-5xl text-alabaster font-light leading-tight uppercase">
            Casa Misión
          </h3>

          <p className="font-body text-slate-muted text-base md:text-lg leading-relaxed max-w-xl">
            {t("caseStudyText")}
          </p>

          {/* Verified Client Testimonial Card Overlay */}
          <div className="border-l-2 border-champagne/50 pl-6 py-2 bg-zinc-950/20 backdrop-blur-sm max-w-lg">
            <p className="font-display italic text-lg md:text-xl text-alabaster/90 font-light leading-relaxed">
              {`"${t("testimonial")}"`}
            </p>
            <span className="font-body text-xs text-champagne tracking-wider uppercase mt-3 block font-medium">
              {t("signOff")}
            </span>
          </div>

          {/* Golden animated text link */}
          <a
            href="http://www.casamision.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-display text-xs tracking-[0.2em] text-champagne uppercase w-fit relative py-2"
          >
            Visit Website
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            <span className="absolute bottom-0 left-1/2 w-0 h-px bg-champagne transition-all duration-500 ease-whisper group-hover:w-full group-hover:left-0" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
