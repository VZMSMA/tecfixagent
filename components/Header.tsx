"use client"
import { useEffect } from "react"
import { useLanguageStore } from "@/lib/store"
import { motion } from "framer-motion"

export default function Header() {
  const { lang, setLang, t } = useLanguageStore()
  const nav = t("nav")

  // Rehydrate persisted language after mount to avoid SSR hydration mismatch
  useEffect(() => {
    useLanguageStore.persist.rehydrate()
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-obsidian/30 border-b border-zinc-900/40">
      <div className="container mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <span className="font-display text-xs sm:text-sm md:text-base text-alabaster tracking-[0.2em] sm:tracking-[0.25em] font-light">
          {t("brand")}
        </span>

        {/* Center Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 absolute left-1/2 -translate-x-1/2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative font-display tracking-[0.2em] font-light text-xs text-slate-muted uppercase hover:text-champagne transition-all duration-whisper ease-whisper"
            >
              {item.label}
              {/* Delicate line expanding outward from center on hover */}
              <span className="pointer-events-none absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-champagne transition-all duration-whisper ease-whisper group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Glass Spotlight Language Toggle */}
        <div className="relative flex items-center gap-1 bg-zinc-950/50 border border-zinc-800/40 rounded-full p-1">
          {(["en", "es"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              aria-label={`Switch language to ${l === "en" ? "English" : "Spanish"}`}
              className={`relative px-4 py-2.5 sm:py-2 rounded-full text-xs font-display tracking-widest uppercase transition-colors duration-300 z-10 ${
                lang === l
                  ? "text-obsidian font-medium"
                  : "text-slate-muted hover:text-alabaster"
              }`}
            >
              {lang === l && (
                <motion.span
                  layoutId="activeLangSpotlight"
                  className="absolute inset-0 bg-champagne rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
