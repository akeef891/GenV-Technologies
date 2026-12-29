"use client"

import { Code2, Globe, LayoutTemplate, Wrench } from "lucide-react"
import SectionHeader from "./SectionHeader"
import { Reveal, TiltCard } from "./motion/MotionPrimitives"

const services = [
  {
    index: "01",
    title: "Business Websites",
    description:
      "Professional websites that establish your online presence and make it easy for customers to find you.",
    icon: Globe,
    glow: "rgba(34, 211, 238, 0.2)",
    accent: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    index: "02",
    title: "Web Applications",
    description:
      "Custom web applications built to streamline operations and deliver smooth, reliable user experiences.",
    icon: Code2,
    glow: "rgba(129, 140, 248, 0.22)",
    accent: "text-indigo-300 border-indigo-400/30 bg-indigo-400/10",
  },
  {
    index: "03",
    title: "Landing Pages",
    description:
      "Focused landing pages designed to present your offer clearly and turn visitors into enquiries.",
    icon: LayoutTemplate,
    glow: "rgba(56, 189, 248, 0.2)",
    accent: "text-sky-300 border-sky-400/30 bg-sky-400/10",
  },
  {
    index: "04",
    title: "Website Maintenance",
    description:
      "Ongoing updates, improvements and care so your website stays fast, secure and up to date.",
    icon: Wrench,
    glow: "rgba(52, 211, 153, 0.18)",
    accent: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-navy-950/75 py-20 sm:py-28"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="bg-dot-pattern mask-radial-fade pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="What we build"
          description="Modern digital solutions tailored to businesses, startups and entrepreneurs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={i * 0.09} className="h-full">
                <TiltCard
                  className="flex h-full flex-col p-7"
                  glowColor={service.glow}
                  maxTilt={10}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${service.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-700 transition-colors duration-300 group-hover:text-cyan-400/70">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mb-3 font-display text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  {/* Animated bottom accent line */}
                  <div className="mt-8 h-px w-full overflow-hidden rounded-full bg-slate-800/80">
                    <div className="h-full w-1/3 bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-500 group-hover:w-full" />
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
