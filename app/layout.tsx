import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import AmbientCanvas from "@/components/three/AmbientCanvas"
import { BackToTop, CursorAura, ScrollProgress } from "@/components/motion/MotionPrimitives"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "GenV Technologies — Turning Ideas Into Digital Experiences",
    template: "%s | GenV Technologies",
  },
  description:
    "GenV Technologies is a digital solutions and product development studio. We design and develop modern websites, web applications and digital products that help businesses move forward.",
  keywords: [
    "GenV Technologies",
    "digital solutions",
    "web development",
    "web applications",
    "landing pages",
    "website maintenance",
    "digital products",
  ],
  openGraph: {
    type: "website",
    siteName: "GenV Technologies",
    title: "GenV Technologies — Turning Ideas Into Digital Experiences",
    description:
      "We design and develop modern websites, web applications and digital products that help businesses move forward",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "GenV Technologies — Turning Ideas Into Digital Experiences",
    description:
      "We design and develop modern websites, web applications and digital products that help businesses move forward.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} dark`}>
      <body className="relative min-h-screen bg-navy-950 text-slate-200 antialiased">
        {/* Global fixed 3D ambient particle field */}
        <AmbientCanvas />
        {/* Global subtle noise grain texture */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[1] opacity-60"
        />
        {/* Desktop interactive cursor light aura */}
        <CursorAura />
        {/* Top neon scroll progress bar */}
        <ScrollProgress />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-navy-950"
        >
          Skip to content
        </a>

        <div className="relative z-20">
          <Navigation />
          {children}
          <Footer />
        </div>
        <BackToTop />
      </body>
    </html>
  )
}
