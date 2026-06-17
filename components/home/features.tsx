import Image from 'next/image'
import Link from 'next/link'
import { ScrollReveal } from '@/components/scroll-reveal'

const features = [
  {
    tag: 'Disciplines',
    title: 'Types of Skating',
    description:
      'From the graceful arcs of figure skating to the explosive velocity of speed skating — explore the many forms ice disciplines take.',
    href: '/types',
    image: '/images/speed-skating.png',
    imageAlt: 'Speed skater in aerodynamic tuck position',
  },
  {
    tag: 'Craft',
    title: 'Techniques & Training',
    description:
      'The foundation of every great skater is built through systematic practice, body conditioning, and mastery of fundamental movement patterns.',
    href: '/techniques',
    image: '/images/training.png',
    imageAlt: 'Figure skater warming up at the rink edge',
  },
  {
    tag: 'Heritage',
    title: 'History in Canada',
    description:
      'Skating is woven into the fabric of Canadian identity — from frozen ponds to purpose-built arenas, the story spans generations.',
    href: '/history',
    image: '/images/outdoor-rink.png',
    imageAlt: 'Outdoor natural ice rink in Canadian winter landscape',
  },
  {
    tag: 'Equipment',
    title: 'Gear & Equipment',
    description:
      'Understanding the anatomy of ice skates — blades, boots, and protective gear — is essential to appreciating the sport\'s technical precision.',
    href: '/equipment',
    image: '/images/skate-equipment.png',
    imageAlt: 'Figure skating boots and blades on a dark surface',
  },
]

export function HomeFeatures() {
  return (
    <section className="relative py-24 md:py-36 bg-[var(--navy-mid)]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.1)] to-transparent" aria-hidden="true" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <ScrollReveal className="mb-16">
          <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
            Explore the World of Ice
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold text-[var(--ice)] text-balance max-w-xl leading-[1.1]">
            Everything you need to know
          </h2>
        </ScrollReveal>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Large feature — top left */}
          <ScrollReveal delay={50} className="md:row-span-2">
            <FeatureCard feature={features[0]} large />
          </ScrollReveal>

          {/* Two stacked right */}
          <ScrollReveal delay={100}>
            <FeatureCard feature={features[1]} />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <FeatureCard feature={features[2]} />
          </ScrollReveal>

          {/* Bottom full-width-ish */}
          <ScrollReveal delay={200} className="md:col-span-2 lg:col-span-1 lg:col-start-2">
            <FeatureCard feature={features[3]} wide />
          </ScrollReveal>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.1)] to-transparent" aria-hidden="true" />
    </section>
  )
}

function FeatureCard({
  feature,
  large,
  wide,
}: {
  feature: (typeof features)[0]
  large?: boolean
  wide?: boolean
}) {
  return (
    <Link
      href={feature.href}
      className={`group relative overflow-hidden block bg-[var(--navy-light)] hover-lift ${
        large ? 'aspect-[4/5] md:h-full min-h-[420px]' : wide ? 'aspect-video' : 'aspect-[4/3]'
      }`}
    >
      <Image
        src={feature.image}
        alt={feature.imageAlt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,16,31,0.92)] via-[rgba(7,16,31,0.4)] to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
          {feature.tag}
        </p>
        <h3 className={`font-display font-bold text-[var(--ice)] leading-tight ${large ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
          {feature.title}
        </h3>
        <p className="mt-2 text-[var(--ice-dim)] text-sm leading-relaxed font-sans font-light line-clamp-3">
          {feature.description}
        </p>
        <span className="inline-flex items-center gap-2 mt-4 text-[var(--soft-blue)] text-xs tracking-widest uppercase font-sans group-hover:gap-3 transition-all duration-200">
          Explore
          <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  )
}
