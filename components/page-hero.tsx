'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  tag?: string
  title: string
  subtitle?: string
  className?: string
}

export function PageHero({ tag, title, subtitle, className }: PageHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const timer = setTimeout(() => el.classList.add('visible'), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className={cn(
        'relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden',
        className
      )}
    >
      {/* Background lines decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[rgba(184,212,240,0.06)] to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[rgba(184,212,240,0.04)] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.15)] to-transparent" />
      </div>

      <div
        ref={heroRef}
        className="section-reveal max-w-[1400px] mx-auto px-6 lg:px-10"
      >
        {tag && (
          <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-4">
            {tag}
          </p>
        )}
        <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-[var(--ice)] text-balance leading-[1.05] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-[var(--ice-dim)] text-lg md:text-xl leading-relaxed max-w-2xl font-sans font-light">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
