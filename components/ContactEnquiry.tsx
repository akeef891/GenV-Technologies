"use client"

import { useState } from "react"
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  Sparkles,
} from "lucide-react"
import SectionHeader from "./SectionHeader"
import { MagneticWrap, Reveal } from "./motion/MotionPrimitives"

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "genvtechnologies@gmail.com"

const FOUNDER_PORTFOLIO_URL =
  process.env.NEXT_PUBLIC_FOUNDER_PORTFOLIO_URL ||
  "https://mohammedakeef.netlify.app/"

const serviceOptions = [
  "Business Website",
  "Web Application",
  "Landing Page",
  "Website Maintenance",
]

const expectations = [
  "Direct reply from the studio founder",
  "Clear scope, timeline, and honest guidance",
  "Modern, responsive, performance-first builds",
  "Built with clean, maintainable code",
]

export default function ContactEnquiry() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [selectedService, setSelectedService] = useState(serviceOptions[0])
  const [message, setMessage] = useState("")

  const subject = `New Business Enquiry — ${selectedService} | GenV Technologies`
  const body = [
    `Name: ${name.trim() || "(Your name)"}`,
    `Company / Brand: ${company.trim() || "(Optional)"}`,
    `Interest: ${selectedService}`,
    "",
    "Project details:",
    message.trim() || "(Tell us briefly about your idea or goals)",
    "",
  ].join("\n")

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-950/95 py-28"
    >
      {/* Subtle architectural glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-indigo-500/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact & Enquiry"
          title="Have a project in mind? Let's talk."
          description="Pick what you need, add a quick note, and send a pre-filled enquiry directly from your email app."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info & Studio Promise */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
              />

              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Accepting new projects
                </div>

                <h3 className="mb-3 font-display text-2xl font-bold text-white">
                  Direct email, zero friction.
                </h3>
                <p className="mb-7 text-sm leading-relaxed text-slate-400">
                  Prefer writing directly? Reach out anytime — we review every
                  enquiry personally and follow up with practical next steps.
                </p>

                {/* Email pill with one-click copy */}
                <div className="mb-8 flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/25 bg-navy-950/90 p-3.5 transition-colors hover:border-cyan-400/55">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-cyan-300 transition hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{CONTACT_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* What to expect list */}
                <div className="space-y-3 border-t border-slate-800/80 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    What to expect
                  </p>
                  {expectations.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick direct links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
                <a
                  href={FOUNDER_PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  Founder&apos;s Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/akeef891"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.instagram.com/genv_technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Quick Project Brief Builder */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
              />

              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-400/10 text-indigo-300">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Quick Project Brief
                  </h3>
                  <p className="text-xs text-slate-400">
                    Builds a pre-filled draft straight in your email client
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {/* Service selector pills */}
                <div>
                  <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    What are we building?
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {serviceOptions.map((option) => {
                      const active = selectedService === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedService(option)}
                          className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                            active
                              ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                              : "border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Name + Company */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="mb-2 block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-company"
                      className="mb-2 block text-xs font-medium text-slate-300"
                    >
                      Company / Brand (optional)
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Northstar Studio"
                      className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="brief-message"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="brief-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What problem are you solving, key pages/features, or rough timeline..."
                    className="w-full resize-none rounded-xl border border-slate-700/80 bg-navy-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                {/* Launch mailto CTA */}
                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Opens your default email app addressed to{" "}
                    <span className="text-slate-300">{CONTACT_EMAIL}</span>
                  </p>
                  <MagneticWrap>
                    <a
                      href={mailtoHref}
                      className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 px-7 py-3.5 text-sm font-bold tracking-wide text-navy-950 shadow-[0_0_26px_rgba(34,211,238,0.35)] transition-shadow hover:shadow-[0_0_38px_rgba(34,211,238,0.58)]"
                    >
                      <Send className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">Open Email Draft</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                    </a>
                  </MagneticWrap>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
