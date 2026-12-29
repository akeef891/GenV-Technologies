"use client"

import { motion } from "framer-motion"

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  const isCenter = align === "center"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: "transform, opacity" }}
      className={
        isCenter ? "mx-auto mb-16 max-w-3xl text-center" : "mb-16 max-w-3xl"
      }
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 backdrop-blur-md ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
          />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="mb-5 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
        <span className="text-gradient-cyan">{title}</span>
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
