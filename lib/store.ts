import { create } from "zustand"
import { persist } from "zustand/middleware"

type Language = "en" | "es"

interface Service {
  title: string
  desc: string
}

interface NavItem {
  label: string
  href: string
}

interface Translation {
  brand: string
  nav: NavItem[]
  heroTitle: string
  heroParagraph: string
  servicesTitle: string
  services: Service[]
  caseStudyHeader: string
  caseStudyText: string
  testimonial: string
  signOff: string
  contactHeader: string
  ctaPrimary: string
  ctaSecondary: string
}

interface LanguageState {
  lang: Language
  setLang: (lang: Language) => void
  t: <K extends keyof Translation>(key: K) => Translation[K]
}

const translations: Record<Language, Translation> = {
  en: {
    brand: "T E C F I X A G E N T",
    nav: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Expertise", href: "#expertise" },
      { label: "Case Study", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
    heroTitle: "Marco Zenil. Elite Technology Consultant & Strategy.",
    heroParagraph:
      "For 30+ years, I have architected, secured, and optimized critical IT infrastructure for enterprise firms, luxury residences, and expatriates in San Miguel de Allende.",
    servicesTitle: "Bespoke Technical Services",
    services: [
      {
        title: "Technology Consulting & Training",
        desc: "One-on-one lessons, corporate coaching, and software training in the comfort of your home or office.",
      },
      {
        title: "Expert Diagnostic Repair & Support",
        desc: "Premium diagnostic repair for desktops, laptops, tablets, and networks. Guaranteed home service. Diagnosed and explained in simple terms.",
      },
      {
        title: "Next-Generation Smart Home Automation",
        desc: "Next-generation automation. VPN configuration, intelligent mesh routers, surveillance cameras, and custom IoT control boards.",
      },
      {
        title: "Premium Web Design & Optimization",
        desc: "Handcrafted, search-engine-optimized websites with rapid 24-hour demo capabilities and robust secure hosting.",
      },
      {
        title: "AI Integration & Workflow Automation",
        desc: "Workflow automation, autonomous custom agents, and AI strategy consulting designed to save hundreds of operational hours.",
      },
    ],
    caseStudyHeader: "EXPAT LUXURY INFRASTRUCTURE CASE STUDY",
    caseStudyText:
      "Web infrastructure support for Casa Misión de San Miguel, an opulent boutique hotel modeled after the historical Paradors of Spain.",
    testimonial: "Marco did an excellent work.",
    signOff: "— Owner, Casa Misión de San Miguel",
    contactHeader: "Initiate Consultation",
    ctaPrimary: "Schedule Consultation",
    ctaSecondary: "WhatsApp Support",
  },
  es: {
    brand: "T E C F I X A G E N T",
    nav: [
      { label: "Inicio", href: "#home" },
      { label: "Servicios", href: "#services" },
      { label: "Experiencia", href: "#expertise" },
      { label: "Caso de Éxito", href: "#work" },
      { label: "Contacto", href: "#contact" },
    ],
    heroTitle: "Marco Zenil. Consultor de Tecnología de Élite y Estrategia.",
    heroParagraph:
      "Durante más de 30 años, he diseñado, asegurado y optimizado infraestructura de TI crítica para empresas de gran escala, residencias de lujo y expatriados en San Miguel de Allende.",
    servicesTitle: "Servicios Técnicos Especializados",
    services: [
      {
        title: "Consultoría Tecnológica y Capacitación",
        desc: "Clases personalizadas uno a uno, capacitación corporativa y entrenamiento de software en la comodidad de su hogar u oficina.",
      },
      {
        title: "Reparación y Soporte de Diagnóstico Premium",
        desc: "Reparación y diagnóstico premium para computadoras, laptops, tabletas y redes. Servicio a domicilio garantizado.",
      },
      {
        title: "Automatización de Hogar Inteligente de Próxima Generación",
        desc: "Automatización de siguiente generación. Configuración de VPN, enrutadores de malla, cámaras de seguridad y tableros IoT personalizados.",
      },
      {
        title: "Diseño Web Premium y Optimización",
        desc: "Sitios web personalizados y optimizados para motores de búsqueda con demos rápidas en 24 horas y alojamiento seguro.",
      },
      {
        title: "Integración de IA y Automatización de Flujos de Trabajo",
        desc: "Automatización de flujos de trabajo, agentes de IA autónomos y consultoría estratégica de IA diseñada para ahorrar cientos de horas operativas.",
      },
    ],
    caseStudyHeader: "ESTUDIO DE CASO: INFRAESTRUCTURA DE LUJO",
    caseStudyText:
      "Soporte de infraestructura web para Casa Misión de San Miguel, un hotel boutique opulento inspirado en los paradores históricos de España.",
    testimonial: "Marco hizo un excelente trabajo.",
    signOff: "— Propietario, Casa Misión de San Miguel",
    contactHeader: "Iniciar Consulta",
    ctaPrimary: "Agendar Consulta",
    ctaSecondary: "Soporte por WhatsApp",
  },
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      lang: "en",
      setLang: (lang) => set({ lang }),
      t: (key) => translations[get().lang][key],
    }),
    { name: "tecfix-language-storage", skipHydration: true }
  )
)
