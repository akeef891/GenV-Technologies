"use client"

import { motion } from "framer-motion"
import SectionHeader from "./SectionHeader"
import { Reveal, TiltCard } from "./motion/MotionPrimitives"

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We understand your goals, requirements and the problem your project needs to solve.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We shape the structure, visual direction and user experience of your project.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build the product with modern, reliable technology and clean, maintainable code.",
  },
  {
    number: "04",
    title: "Testing & Quality Assurance",
    description:
      "We verify functionality, responsiveness and accessibility before anything goes live.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We help you launch with confidence and stay available for improvements and maintenance.",
  },
]

export default function DevelopmentProcess() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-y border-slate-800/50 bg-surface/90 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Development Process"
          title="How we work"
          description="A clear, practical process from first conversation to launch."
        />

        <div className="relative">
          {/* Glowing horizontal connector line on desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-8 right-8 top-11 hidden h-px origin-left bg-gradient-to-r from-cyan-400/20 via-cyan-400/70 to-indigo-400/40 lg:block"
          />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, i) => (
              <li key={step.number}>
                <Reveal delay={i * 0.1} className="h-full">
                  <TiltCard
                    className="flex h-full flex-col p-6"
                    glowColor="rgba(34, 211, 238, 0.18)"
                    maxTilt={9}
                  >
                    <div className="mb-6 flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-navy-950 font-display text-lg font-bold text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)] transition-transform duration-300 group-hover:scale-110">
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 to-transparent lg:hidden"
                      />
                    </div>
                    <h3 className="mb-2.5 font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </TiltCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
