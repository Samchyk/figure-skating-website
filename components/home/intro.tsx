import Image from 'next/image'
import Link from 'next/link'
import { ScrollReveal } from '@/components/scroll-reveal'

export function HomeIntro() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.12)] to-transparent" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image — offset/asymmetric */}
          <ScrollReveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-w-sm md:max-w-md lg:max-w-none overflow-hidden">
              <Image
                src="/images/skater-spin.png"
                alt="Figure skater performing a spin on ice"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent opacity-40" />
            </div>
            {/* Offset accent box */}
            <div
              className="absolute -bottom-6 -right-6 w-48 h-32 border border-[rgba(184,212,240,0.15)] hidden lg:block"
              aria-hidden="true"
            />
            <div
              className="absolute -top-4 -left-4 w-24 h-24 border border-[rgba(184,212,240,0.08)] hidden lg:block"
              aria-hidden="true"
            />
          </ScrollReveal>

          {/* Text */}
          <div className="order-1 lg:order-2 flex flex-col gap-6">
            <ScrollReveal delay={100}>
              <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium">
                What Is Figure Skating
              </p>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold text-[var(--ice)] leading-[1.1] text-balance">
                Where sport becomes an art form
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-[var(--ice-dim)] leading-relaxed font-sans text-base md:text-lg font-light">
                Figure skating is a discipline that demands extraordinary physical conditioning, precise technical skill, and a deep sense of musical interpretation. Performed on ice, it is one of the most demanding — and most captivating — athletic pursuits in the world.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={250}>
              <p className="text-[var(--silver)] leading-relaxed font-sans text-base font-light">
                Canada has been central to the evolution of this sport, producing some of the most technically advanced skaters and contributing to the rules, culture, and aesthetics of skating globally.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <Link
                href="/what-is-skating"
                className="inline-flex items-center gap-3 text-[var(--soft-blue)] text-sm font-sans font-medium group mt-2 hover:text-[var(--ice)] transition-colors duration-200"
              >
                Learn more
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
