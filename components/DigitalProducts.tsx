"use client"

import { ArrowUpRight, Cpu, Rocket } from "lucide-react"
import SectionHeader from "./SectionHeader"
import { Reveal, TiltCard } from "./motion/MotionPrimitives"

const products = [
  {
    name: "Smart Queue",
    description:
      "A digital product for managing queues and customer flow — independently developed by GenV Technologies.",
    status: "Live product",
    url: "https://get-smartqueue.vercel.app",
    live: true,
    icon: Rocket,
    glow: "rgba(34, 211, 238, 0.2)",
  },
  {
    name: "Future SaaS applications",
    description:
      "Independently developed software products currently taking shape at GenV Technologies.",
    status: "In development",
    url: undefined,
    live: false,
    icon: Cpu,
    glow: "rgba(129, 140, 248, 0.22)",
  },
]

export default function DigitalProducts() {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-navy-950/75 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Digital Products"
          title="Products we're building"
          description="Independently developed digital products by GenV Technologies."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {products.map((product, i) => {
            const Icon = product.icon
            return (
              <Reveal key={product.name} delay={i * 0.14} className="h-full">
                <TiltCard
                  className="flex h-full flex-col p-8 sm:p-10"
                  glowColor={product.glow}
                  maxTilt={7}
                >
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                        product.live
                          ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                          : "border-indigo-400/35 bg-indigo-400/10 text-indigo-300"
                      }`}
                    >
                      <span className="relative flex h-2 w-2">
                        <span
                          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                            product.live ? "bg-emerald-400" : "bg-indigo-400"
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-2 w-2 rounded-full ${
                            product.live ? "bg-emerald-400" : "bg-indigo-400"
                          }`}
                        />
                      </span>
                      {product.status}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-800/60 text-cyan-300 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <h3 className="mb-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="mb-8 flex-1 leading-relaxed text-slate-400">
                    {product.description}
                  </p>

                  {product.url ? (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex w-fit items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
                      aria-label={`${product.name} (opens in a new tab)`}
                    >
                      Visit product
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                      <span className="h-px w-8 bg-gradient-to-r from-indigo-400/70 to-transparent" />
                      Coming soon
                    </div>
                  )}
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
