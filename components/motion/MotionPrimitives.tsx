"use client"

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion"
import { ArrowUp } from "lucide-react"
import React, { useEffect, useRef, useState } from "react"

/**
 * Slim neon cyan-to-violet scroll progress bar fixed to top of viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, willChange: "transform" }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
    />
  )
}

/**
 * Floating Back-to-Top button that fades in smoothly after scrolling down.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/35 bg-navy-950/90 text-cyan-300 shadow-[0_8px_30px_rgba(0,0,0,0.65),0_0_18px_rgba(34,211,238,0.2)] backdrop-blur-md transition-colors duration-200 hover:border-cyan-300 hover:bg-cyan-400/15 hover:text-white active:scale-95"
        >
          <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/**
 * Lightweight ambient pointer-following light aura for desktop dark-mode depth.
 */
export function CursorAura() {
  const mouseX = useMotionValue(-600)
  const mouseY = useMotionValue(-600)
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 28, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 28, mass: 0.4 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [mouseX, mouseY])

  const background = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(34, 211, 238, 0.065), transparent 68%)`

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block"
    />
  )
}

/**
 * Smooth, lag-free 3D perspective tilt card with dynamic radial spotlight glow.
 * Uses pure GPU transform + opacity (no heavy per-card backdrop-blur).
 */
type TiltCardProps = {
  children: React.ReactNode
  className?: string
  glowColor?: string
  maxTilt?: number
}

export function TiltCard({
  children,
  className = "",
  glowColor = "rgba(34, 211, 238, 0.14)",
  maxTilt = 7,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)

  const springX = useSpring(rotateX, { stiffness: 280, damping: 26, mass: 0.5 })
  const springY = useSpring(rotateY, { stiffness: 280, damping: 26, mass: 0.5 })

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${spotX}% ${spotY}%, ${glowColor}, transparent 68%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateX.set((0.5 - py) * maxTilt * 2)
    rotateY.set((px - 0.5) * maxTilt * 2)
    spotX.set(px * 100)
    spotY.set(py * 100)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className={`group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-[linear-gradient(155deg,rgba(13,21,38,0.92)_0%,rgba(6,11,24,0.9)_100%)] shadow-[0_14px_40px_-24px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-cyan-400/50 ${className}`}
      >
        {/* Dynamic spotlight glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Top subtle edge sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent opacity-35 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  )
}

/**
 * Silky-smooth GPU-composited scroll entrance reveal (no blur or heavy 3D jitter).
 */
type RevealProps = {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 22,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "transform, opacity" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Subtle magnetic button wrapper with spring snapback.
 */
export function MagneticWrap({
  children,
  className = "",
  strength = 0.2,
}: {
  children: React.ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 320, damping: 22 })
  const sy = useSpring(y, { stiffness: 320, damping: 22 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

/**
 * Infinite kinetic capability marquee ribbon.
 */
const marqueeItems = [
  "Next.js & React",
  "3D Web Experiences",
  "Web Applications",
  "Business Websites",
  "Interactive Motion",
  "Product Engineering",
  "High-Converting Landing Pages",
  "Scalable Architecture",
  "Responsive UI Systems",
  "Website Maintenance",
]

export function TechMarquee() {
  return (
    <div
      aria-label="Capabilities highlight"
      className="relative overflow-hidden border-y border-slate-800/70 bg-navy-950/95 py-5"
    >
      <div className="mask-edge-fade flex">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 will-change-transform">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-display text-sm font-medium uppercase tracking-[0.22em] text-slate-300/90">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
