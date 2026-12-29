"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import BrandLogo from "./BrandLogo"
import { MagneticWrap } from "./motion/MotionPrimitives"

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("#hero")

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)

      const sections = links.map((l) => l.href.replace("#", ""))
      let current = "#hero"
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 180) current = `#${id}`
        }
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main navigation"
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border border-slate-700/60 bg-navy-950/88 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85),0_0_0_1px_rgba(34,211,238,0.08)] backdrop-blur-xl"
            : "border border-transparent bg-navy-950/35 backdrop-blur-sm"
        }`}
      >
        {/* Bespoke seamless SVG brand logo */}
        <Link href="#hero" aria-label="GenV Technologies — home" className="shrink-0">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav Pill */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-slate-800/80 bg-slate-900/60 p-1 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`relative z-10 block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-cyan-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/30 bg-cyan-400/15 shadow-[0_0_14px_rgba(34,211,238,0.22)]"
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Tablet/Desktop CTA */}
        <div className="hidden lg:block">
          <MagneticWrap>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-navy-950 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-shadow hover:shadow-[0_0_28px_rgba(34,211,238,0.55)]"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </MagneticWrap>
        </div>

        {/* Mobile/Tablet Toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 p-2 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-slate-700/60 bg-navy-950/95 shadow-2xl lg:hidden"
          >
            <ul className="space-y-1 p-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active === link.href
                        ? "bg-cyan-400/12 text-cyan-300"
                        : "text-slate-200 hover:bg-cyan-400/10 hover:text-cyan-300"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-3 text-sm font-semibold text-navy-950"
                >
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
