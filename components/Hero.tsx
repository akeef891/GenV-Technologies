"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowDown, ArrowUpRight, Layers, Sparkles, Zap } from "lucide-react"
import { MagneticWrap } from "./motion/MotionPrimitives"

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[12%] top-[22%] h-72 w-72 animate-pulse-glow rounded-full bg-cyan-400/15 blur-[100px]"
    />
  ),
})

const highlights = [
  { icon: Layers, label: "Modern Web Architecture" },
  { icon: Zap, label: "Interactive 3D & Motion" },
  { icon: Sparkles, label: "Product-First Craft" },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950 pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Layered atmospheric aurora glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_72%_42%,rgba(34,211,238,0.16),transparent_65%),radial-gradient(ellipse_55%_45%_at_22%_28%,rgba(99,102,241,0.14),transparent_60%)]"
      />
      {/* Subtle architectural perspective grid */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern mask-radial-fade pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Interactive 3D WebGL Sculpture */}
      <HeroScene />

      {/* Dark edge vignette for text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950 to-transparent"
      />

      {/* Hero Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-slate-900/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.14)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Digital Solutions &amp; Product Development
          </motion.div>

          {/* Animated Kinetic Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-6 text-balance font-display text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:mb-7 sm:text-6xl lg:text-7xl"
          >
            Turning Ideas Into{" "}
            <span className="text-gradient-shimmer inline-block">
              Digital Experiences.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-8 max-w-xl text-base leading-relaxed text-slate-300/95 sm:mb-10 sm:text-xl"
          >
            We design and develop modern websites, web applications and digital
            products that help businesses move forward.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticWrap>
              <Link
                href="#services"
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 px-8 py-4 text-sm font-bold tracking-wide text-navy-950 shadow-[0_0_32px_rgba(34,211,238,0.4)] transition-all hover:shadow-[0_0_46px_rgba(34,211,238,0.68)] sm:w-auto"
              >
                <span className="relative z-10">Explore Our Services</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <Link
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/55 px-8 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-cyan-400/60 hover:bg-slate-800/75 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)] sm:w-auto"
              >
                View Our Work
                <ArrowUpRight className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </MagneticWrap>
          </motion.div>

          {/* Subtle floating capability pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-wrap items-center gap-3"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800/80 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 backdrop-blur-md"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-400" />
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-slate-400 transition-colors hover:text-cyan-300 sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 backdrop-blur"
        >
          <ArrowDown className="h-3.5 w-3.5 text-cyan-400" />
        </motion.span>
      </motion.a>
    </section>
  )
}
