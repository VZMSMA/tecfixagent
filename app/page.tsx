import Header from "@/components/Header"
import Hero from "@/components/Hero"
import ServicesGrid from "@/components/ServicesGrid"
import Timeline from "@/components/Timeline"
import CaseStudy from "@/components/CaseStudy"
import ContactFooter from "@/components/ContactFooter"
import WhatsAppFloat from "@/components/WhatsAppFloat"

export default function Home() {
  return (
    <main className="relative bg-obsidian text-alabaster overflow-hidden min-h-screen">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0 h-screen w-full overflow-hidden">
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-40"
        />
        {/* Cinematic dark color grading overlays for typography readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#0A0A0B_80%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/20 via-obsidian/60 to-obsidian" />
      </div>

      {/* Floating Header */}
      <Header />

      {/* Content Layer */}
      <div className="relative z-10">
        <Hero />
        <ServicesGrid />
        <Timeline />
        <CaseStudy />
        <ContactFooter />
      </div>

      <WhatsAppFloat />
    </main>
  )
}
