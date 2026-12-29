"use client"

import { ArrowUpRight, Layers, Shield, Sparkles } from "lucide-react"
import SectionHeader from "./SectionHeader"
import { MagneticWrap, Reveal, TiltCard } from "./motion/MotionPrimitives"

type Project = {
  name: string
  description: string
  liveUrl: string
  repoUrl?: string
  accent: "cyan" | "indigo"
  tag: string
}

const projects: Project[] = [
  {
    name: "Life Guardian",
    description:
      "An independently developed digital project built outside of paid client work.",
    liveUrl: "https://life-guardian.vercel.app",
    repoUrl: "https://github.com/akeef891/Life-Guardian",
    accent: "cyan",
    tag: "Safety & Monitoring",
  },
  {
    name: "Smart Queue",
    description:
      "An independently developed digital project built outside of paid client work.",
    liveUrl: "https://get-smartqueue.vercel.app",
    repoUrl: "https://github.com/akeef891/Smart-Queue",
    accent: "indigo",
    tag: "Queue & Flow System",
  },
]

function ProjectVisual({ accent }: { accent: "cyan" | "indigo" }) {
  const isCyan = accent === "cyan"

  return (
    <div
      aria-hidden="true"
      className="relative mb-7 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-slate-700/60 bg-navy-950/90"
    >
      {/* Perspective grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-60 transition-transform duration-700 group-hover:scale-110" />
      {/* Radial core glow */}
      <div
        className={`absolute h-36 w-36 rounded-full blur-2xl transition-all duration-700 group-hover:scale-125 ${
          isCyan ? "bg-cyan-400/25" : "bg-indigo-500/25"
        }`}
      />
      {/* Orbiting holographic rings */}
      <div
        className={`h-28 w-28 animate-spin-slow rounded-full border border-dashed ${
          isCyan ? "border-cyan-400/45" : "border-indigo-400/45"
        }`}
      />
      <div
        className={`absolute h-20 w-20 rounded-full border transition-transform duration-700 group-hover:rotate-45 ${
          isCyan ? "border-cyan-300/40" : "border-indigo-300/40"
        }`}
      />
      {/* Center emblem */}
      <div
        className={`absolute flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-md transition-transform duration-500 group-hover:scale-110 ${
          isCyan
            ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.4)]"
            : "border-indigo-400/50 bg-indigo-400/15 text-indigo-300 shadow-[0_0_24px_rgba(129,140,248,0.4)]"
        }`}
      >
        {isCyan ? (
          <Shield className="h-6 w-6" />
        ) : (
          <Layers className="h-6 w-6" />
        )}
      </div>

      {/* Subtle top-right holographic badge */}
      <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur">
        <Sparkles className="h-3 w-3 text-cyan-400" />
        Live
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-y border-slate-800/50 bg-surface/90 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Projects"
          title="Work we've built"
          description="Independently developed projects — not paid client engagements."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 0.14} className="h-full">
              <TiltCard
                className="flex h-full flex-col p-7 sm:p-8"
                glowColor={
                  project.accent === "cyan"
                    ? "rgba(34, 211, 238, 0.2)"
                    : "rgba(129, 140, 248, 0.22)"
                }
                maxTilt={7}
              >
                <ProjectVisual accent={project.accent} />

                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex w-fit items-center rounded-full border border-slate-700/90 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300">
                    Independently developed
                  </span>
                  <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    {project.tag}
                  </span>
                </div>

                <h3 className="mb-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mb-8 flex-1 leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticWrap>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.55)]"
                      aria-label={`${project.name} live demo (opens in a new tab)`}
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                  </MagneticWrap>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur transition hover:border-cyan-400/60 hover:text-cyan-300"
                      aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      View Code
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
