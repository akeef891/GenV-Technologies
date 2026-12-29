"use client"

import { useId } from "react"

type Props = {
  size?: "sm" | "md" | "lg"
  className?: string
}

export default function BrandLogo({ size = "md", className = "" }: Props) {
  const uid = useId().replace(/:/g, "")
  const gradMain = `genv-main-${uid}`
  const gradInner = `genv-inner-${uid}`
  const glowId = `genv-glow-${uid}`

  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  }

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  }

  const subSizes = {
    sm: "text-[9px] tracking-[0.26em]",
    md: "text-[10px] tracking-[0.28em]",
    lg: "text-[11px] tracking-[0.3em]",
  }

  return (
    <span className={`group inline-flex items-center gap-3 select-none ${className}`}>
      {/* Seamless glowing geometric G/V prism emblem — blends directly into dark bg */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${iconSizes[size]} shrink-0 overflow-visible transition-transform duration-500 ease-out group-hover:scale-105`}
      >
        <defs>
          <linearGradient id={gradMain} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id={gradInner} x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer hexagonal prism frame */}
        <path
          d="M24 3L42 13.5V34.5L24 45L6 34.5V13.5L24 3Z"
          stroke={`url(#${gradMain})`}
          strokeWidth="1.6"
          strokeOpacity="0.65"
          className="transition-all duration-500 group-hover:stroke-opacity-100"
        />

        {/* Subtle inner hexagonal shadow plane */}
        <path
          d="M24 7.5L38 15.6V32.4L24 40.5L10 32.4V15.6L24 7.5Z"
          fill={`url(#${gradMain})`}
          fillOpacity="0.08"
        />

        {/* Sculpted kinetic V-chevron monogram */}
        <g filter={`url(#${glowId})`}>
          <path
            d="M14.5 16.5L24 34L33.5 16.5"
            stroke={`url(#${gradInner})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Floating inner apex spark */}
          <path
            d="M24 14L27.2 19L24 22.5L20.8 19L24 14Z"
            fill={`url(#${gradMain})`}
          />
        </g>

        {/* Precision corner accent ticks */}
        <circle cx="24" cy="3" r="1.6" fill="#67e8f9" />
        <circle cx="42" cy="13.5" r="1.2" fill="#22d3ee" fillOpacity="0.8" />
        <circle cx="6" cy="34.5" r="1.2" fill="#818cf8" fillOpacity="0.85" />
      </svg>

      {/* Refined Stacked Wordmark Lockup */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.02em] text-white ${titleSizes[size]}`}
        >
          Gen
          <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            V
          </span>
        </span>
        <span
          className={`mt-1 font-medium uppercase text-cyan-300/80 transition-colors duration-300 group-hover:text-cyan-200 ${subSizes[size]}`}
        >
          Technologies
        </span>
      </span>
    </span>
  )
}
