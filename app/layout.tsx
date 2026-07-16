import type { Metadata, Viewport } from "next"
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600"],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
})

export const metadata: Metadata = {
  title: "TecFixAgent | Elite Technology Consulting",
  description:
    "Marco Zenil. Elite Technology Consultant & Strategy in San Miguel de Allende.",
  generator: "v0.app",
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0a0b",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-obsidian">
      <body
        className={`${cinzel.variable} ${jakarta.variable} bg-obsidian text-alabaster font-body antialiased selection:bg-champagne/30 selection:text-champagne`}
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
