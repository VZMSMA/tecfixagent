"use client"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const milestones = [
  { year: "2024", title: "Bachelor's Degree in Computer Systems Engineering" },
  { year: "2020", title: "AWS, HTML5, CSS, Python, ELM Qt & Java Master Class Update" },
  {
    year: "2015-2019",
    title: "VMware Workspace Suite, Wix Professional, Microsoft & Apple Workshops",
  },
  { year: "1995-2010", title: "System Manager at Law Firm Pazos Chávez, S.C." },
  { year: "1992-1994", title: "Network Administrator and Computer Educator" },
]

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section
      id="expertise"
      ref={containerRef}
      className="scroll-mt-24 py-24 md:py-36 container mx-auto px-6 relative z-10"
    >
      <div className="relative max-w-3xl mx-auto">
        {/* Dynamic Gold Line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 md:left-1/2 top-0 w-px bg-champagne origin-top"
        />

        <div className="flex flex-col gap-16">
          {milestones.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Dot Indicator */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 -translate-x-1.5 md:-translate-x-1.5 rounded-full bg-obsidian border border-champagne mt-1.5 z-10" />

              {/* Content */}
              <div
                className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <span className="font-display text-champagne text-sm tracking-[0.2em] uppercase mb-2 block font-medium">
                  {item.year}
                </span>
                <h3 className="font-body text-alabaster text-base md:text-lg font-light leading-relaxed">
                  {item.title}
                </h3>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
