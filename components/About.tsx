"use client"

import { Compass, Eye, ShieldCheck } from "lucide-react"
import SectionHeader from "./SectionHeader"
import { Reveal, TiltCard } from "./motion/MotionPrimitives"

const values = [
  "Innovation",
  "Reliability",
  "Transparency",
  "User-focused design",
  "Continuous improvement",
]

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-800/50 bg-surface/90 py-20 sm:py-28"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About GenV"
          title="Turning ideas into practical digital experiences"
          description="Thoughtful design, reliable engineering, and modern problem-solving built for ambitious businesses."
        />

        {/* Glassmorphic Studio Manifesto */}
        <Reveal>
          <div className="glass-panel relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />
            <div className="space-y-6 text-center sm:text-left">
              <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">
                <strong className="font-semibold text-white">
                  GenV Technologies
                </strong>{" "}
                is an emerging digital solutions and product development studio
                focused on turning ideas into practical digital experiences.
              </p>
              <p className="leading-relaxed text-slate-300/90">
                We build modern business websites, web applications, landing
                pages and digital products that help businesses establish their
                online presence, improve their operations and explore new
                opportunities.
              </p>
              <p className="leading-relaxed text-slate-400">
                Our approach combines thoughtful design, reliable technology and
                practical problem-solving to create digital experiences that are
                useful, accessible and scalable.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3D Tilt Pillars */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal delay={0.08}>
            <TiltCard className="h-full p-8" glowColor="rgba(34, 211, 238, 0.18)">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)]">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-white">
                Our Mission
              </h3>
              <p className="leading-relaxed text-slate-400">
                To help businesses and entrepreneurs transform their ideas into
                meaningful digital solutions through technology, creativity and
                continuous innovation.
              </p>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.18}>
            <TiltCard
              className="h-full p-8"
              glowColor="rgba(129, 140, 248, 0.2)"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-400/10 text-indigo-300 shadow-[0_0_20px_rgba(129,140,248,0.2)]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-white">
                Our Vision
              </h3>
              <p className="leading-relaxed text-slate-400">
                To grow into a trusted technology brand known for building
                useful digital products and delivering impactful solutions for
                businesses.
              </p>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.28}>
            <TiltCard className="h-full p-8" glowColor="rgba(52, 211, 153, 0.16)">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.16)]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-white">
                Our Core Values
              </h3>
              <ul className="space-y-2.5 text-slate-300/90">
                {values.map((value) => (
                  <li key={value} className="flex items-center gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                    />
                    {value}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
