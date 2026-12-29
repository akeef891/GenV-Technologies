"use client"

import { useState } from "react"
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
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

/**
 * Custom seamless geometric emblem for the Quick Project Brief header.
 */
function BriefEmblem() {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-11 w-11 shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient id="brief-grad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="brief-fill" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.12" />
        </linearGradient>
        <filter id="brief-glow" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Rounded chamfered frame */}
      <path
        d="M12 4H32L40 12V32L32 40H12L4 32V12L12 4Z"
        fill="url(#brief-fill)"
        stroke="url(#brief-grad)"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />

      {/* Precision vector paper-plane / launch arrow */}
      <g filter="url(#brief-glow)">
        <path
          d="M11 22.5L32.5 12L25.5 33L20.5 25L11 22.5Z"
          stroke="url(#brief-grad)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="#061224"
          fillOpacity="0.85"
        />
        <path
          d="M20.5 25L32.5 12"
          stroke="#e0f2fe"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Corner node spark */}
      <circle cx="32.5" cy="12" r="1.6" fill="#67e8f9" />
    </svg>
  )
}

export default function ContactEnquiry() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [selectedService, setSelectedService] = useState(serviceOptions[0])
  const [message, setMessage] = useState("")
  const [feedback, setFeedback] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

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

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`

  const fullDraftText = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(fullDraftText)
      setCopiedDraft(true)
      setError(null)
      setFeedback("Draft copied to clipboard — paste it into any email app!")
      setTimeout(() => {
        setCopiedDraft(false)
        setFeedback(null)
      }, 3600)
    } catch {
      setError("Could not access clipboard. Please use Open in Gmail instead.")
    }
  }

  const handleOpenGmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() && !message.trim()) {
      setError("Add your name or a quick note about your project first.")
      setFeedback(null)
      return
    }
    setError(null)
    window.open(gmailHref, "_blank", "noopener,noreferrer")
    setFeedback("Gmail compose opened in a new tab with your project brief pre-filled.")
    setTimeout(() => setFeedback(null), 5000)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-950/95 py-20 sm:py-28"
    >
      {/* Subtle architectural glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-[110px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-500/12 blur-[110px] sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact & Enquiry"
          title="Have a project in mind? Let's talk."
          description="Pick what you need, add a quick note, and launch a pre-filled brief in Gmail, your email app, or copy it in one click."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Direct Contact Info & Studio Promise */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-9">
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
                <div className="mb-8 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-cyan-400/25 bg-navy-950/90 p-3 transition-colors hover:border-cyan-400/55 sm:flex-nowrap sm:p-3.5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-w-0 items-center gap-3 text-xs font-medium text-cyan-300 transition hover:text-white sm:text-sm"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 sm:h-10 sm:w-10">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{CONTACT_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {copiedEmail ? (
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
              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-6">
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

          {/* Right Column: Working Interactive Quick Project Brief Builder */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleOpenGmail}
              className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
              />

              <div>
                {/* Header with bespoke SVG emblem */}
                <div className="mb-7 flex items-center gap-4">
                  <BriefEmblem />
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      Quick Project Brief
                    </h3>
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Pre-fills your enquiry straight into Gmail or any email app
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Service selector pills */}
                  <div>
                    <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      What are we building?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map((option) => {
                        const active = selectedService === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedService(option)}
                            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                              active
                                ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.18)]"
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
                        onChange={(e) => {
                          setName(e.target.value)
                          if (error) setError(null)
                        }}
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
                      onChange={(e) => {
                        setMessage(e.target.value)
                        if (error) setError(null)
                      }}
                      placeholder="What problem are you solving, key pages/features, or rough timeline..."
                      className="w-full resize-none rounded-xl border border-slate-700/80 bg-navy-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                </div>
              </div>

              {/* Validation / Confirmation Banner + Actions */}
              <div className="mt-6 space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200"
                  >
                    {error}
                  </p>
                )}

                {feedback && (
                  <p
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    {feedback}
                  </p>
                )}

                <div className="flex flex-col gap-3 border-t border-slate-800/80 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/55 hover:text-cyan-300"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Draft Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Draft
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/55 hover:text-cyan-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Email App
                    </a>
                  </div>

                  <MagneticWrap className="w-full sm:w-auto">
                    <button
                      type="submit"
                      className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 px-7 py-3 text-sm font-bold tracking-wide text-navy-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-shadow hover:shadow-[0_0_38px_rgba(34,211,238,0.6)] sm:w-auto"
                    >
                      <Send className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">Open in Gmail</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                    </button>
                  </MagneticWrap>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
