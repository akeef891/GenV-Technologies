"use client"

import Link from "next/link"
import { ArrowUpRight, Globe, Mail } from "lucide-react"
import BrandLogo from "./BrandLogo"

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
]

const focusTags = [
  "Business Websites",
  "Web Apps",
  "Landing Pages",
  "Maintenance",
]

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "genvtechnologies@gmail.com"

const FOUNDER_PORTFOLIO_URL =
  process.env.NEXT_PUBLIC_FOUNDER_PORTFOLIO_URL ||
  "https://mohammedakeef.netlify.app/"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800/70 bg-navy-950">
      {/* Top luminous gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
      />
      {/* Subtle architectural perspective grid */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern mask-radial-fade pointer-events-none absolute inset-0 opacity-25"
      />
      {/* Soft aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.1),rgba(99,102,241,0.08)_45%,transparent_72%)]"
      />
      {/* Subtle oversized brand watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[110px] font-black tracking-tighter text-white/[0.025] sm:text-[180px] lg:text-[230px]"
      >
        GenV
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Explore + Connect */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="#hero"
              aria-label="GenV Technologies — home"
              className="inline-block"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Digital solutions and product development studio turning ideas into
              modern, impactful digital experiences.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-cyan-300 transition hover:border-cyan-400/55 hover:bg-cyan-400/10 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              {CONTACT_EMAIL}
            </a>

            {/* Live availability status + focus tags filling the column cleanly */}
            <div className="mt-6 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Available for new projects
              </div>
              <div className="flex flex-wrap gap-2">
                {focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-[11px] font-medium text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Explore
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-slate-700 transition-colors group-hover:bg-cyan-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Connect
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="https://github.com/akeef891"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Founder's GitHub profile (opens in a new tab)"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3 text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4 text-cyan-400"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    Founder&apos;s GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>
              </li>

              <li>
                <a
                  href={FOUNDER_PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Founder's Portfolio (opens in a new tab)"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3 text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <Globe className="h-4 w-4 text-indigo-400" />
                    Founder&apos;s Portfolio
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>
              </li>

              <li>
                <a
                  href="https://www.instagram.com/genv_technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GenV Technologies on Instagram (opens in a new tab)"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3 text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4 text-cyan-400"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    Instagram — GenV Technologies
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} GenV Technologies. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Crafted with modern web &amp; 3D technologies.
          </p>
        </div>
      </div>
    </footer>
  )
}
