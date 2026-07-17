"use client"
import { useLanguageStore } from "@/lib/store"

export default function ContactFooter() {
  const { t } = useLanguageStore()

  return (
    <footer
      id="contact"
      className="scroll-mt-24 relative bg-[#070708] py-24 md:py-36 border-t border-zinc-900/30 z-10"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Inquiry / Form Column */}
          <div className="flex flex-col gap-8">
            <h2 className="font-display text-3xl text-alabaster uppercase tracking-[0.15em] font-light">
              {t("contactHeader")}
            </h2>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-8 max-w-md"
            >
              <input
                type="text"
                required
                placeholder="Name / Nombre"
                aria-label="Name"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm text-alabaster placeholder-slate-muted focus:outline-none focus:border-champagne transition-colors duration-[700ms] ease-whisper"
              />
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm text-alabaster placeholder-slate-muted focus:outline-none focus:border-champagne transition-colors duration-[700ms] ease-whisper"
              />
              <textarea
                rows={4}
                required
                placeholder="Project Details / Detalles"
                aria-label="Project details"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm text-alabaster placeholder-slate-muted focus:outline-none focus:border-champagne transition-colors duration-[700ms] ease-whisper resize-none"
              />

              <button
                type="submit"
                className="font-display text-xs tracking-widest text-champagne hover:text-alabaster uppercase border-b border-champagne pb-1 transition-colors duration-300 w-fit"
              >
                Send Request
              </button>
            </form>
          </div>

          {/* Contact Details & Brand Info Column */}
          <div className="flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-6">
              <span className="font-display text-champagne text-xs tracking-[0.25em] uppercase font-medium">
                Direct Line
              </span>
              <p className="font-body text-xl text-alabaster font-light">
                <a
                  href="tel:+524151514485"
                  className="hover:text-champagne transition-colors duration-300"
                >
                  +52 415 151 4485
                </a>
              </p>
              <p className="font-body text-xl text-alabaster font-light">
                <a
                  href="mailto:info@tecfixagent.com"
                  className="hover:text-champagne transition-colors duration-300"
                >
                  info@tecfixagent.com
                </a>
              </p>
              <p className="font-body text-sm text-slate-muted">
                San Miguel de Allende, Guanajuato, Mexico
              </p>
            </div>

            <div className="border-t border-zinc-900/50 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <span className="font-display text-xs tracking-widest text-slate-muted uppercase">
                &copy; {new Date().getFullYear()} TecFixAgent. All Rights Reserved 2026.
              </span>
              <span className="font-display text-xs tracking-widest text-champagne uppercase">
                Handcrafted Tech Luxury Consulting
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
