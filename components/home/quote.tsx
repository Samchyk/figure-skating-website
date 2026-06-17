import Image from 'next/image'
import { ScrollReveal } from '@/components/scroll-reveal'

export function HomeQuote() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      {/* Full-bleed background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/ice-texture.png"
          alt=""
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy)] via-transparent to-[var(--navy)]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <ScrollReveal className="max-w-4xl mx-auto text-center">
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-[var(--soft-blue)] mx-auto mb-10" aria-hidden="true" />
          <blockquote>
            <p className="font-display text-[clamp(1.6rem,4.5vw,3.2rem)] font-bold text-[var(--ice)] leading-[1.2] text-balance">
              &ldquo;On ice, the body finds a language it cannot speak on land — a grammar of balance, edge, and flight.&rdquo;
            </p>
          </blockquote>
          <div className="mt-10 w-px h-16 bg-gradient-to-t from-transparent to-[var(--soft-blue)] mx-auto" aria-hidden="true" />
        </ScrollReveal>
      </div>
    </section>
  )
}
