import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Types of Skating',
  description: 'Explore the different disciplines of ice skating — figure, speed, recreational, and artistic — each with its own culture, technique, and beauty.',
}

const disciplines = [
  {
    number: '01',
    name: 'Figure Skating',
    tag: 'Artistry & Precision',
    image: '/images/skater-spin.png',
    imageAlt: 'Figure skater performing a spin',
    description:
      'The most visually expressive ice discipline, figure skating combines athletic jumping and spinning with choreography, musical interpretation, and edge artistry. Divided into singles, pairs, ice dance, and synchronized skating, the sport encompasses an enormous range of technical and artistic demands.',
    aspects: [
      'Singles: individual performance with full technical content',
      'Pairs: synchronised skating with lifts, throws, and side-by-side elements',
      'Ice Dance: choreography-focused, emphasising rhythm and musicality',
      'Synchronized: teams of 8–20 skaters performing intricate formations',
    ],
  },
  {
    number: '02',
    name: 'Speed Skating',
    tag: 'Power & Velocity',
    image: '/images/speed-skating.png',
    imageAlt: 'Speed skater in aerodynamic tuck position',
    description:
      'Speed skating is a competitive race against the clock — or against opponents — on ice. Two primary formats exist: long track, conducted on 400-metre ovals, and short track, on a smaller course inside a standard arena. Both test cardiovascular capacity, blade technique, and tactical awareness.',
    aspects: [
      'Long track: distances from 500m to 10,000m on 400m ovals',
      'Short track: tactical, contact-heavy racing on a 111m course',
      'Sprint events: explosive 500m races decided in under 40 seconds',
      'Mass start: large-field events with tactical group dynamics',
    ],
  },
  {
    number: '03',
    name: 'Recreational Skating',
    tag: 'Accessibility & Joy',
    image: '/images/outdoor-rink.png',
    imageAlt: 'Outdoor natural ice rink in a Canadian winter landscape',
    description:
      'Recreational skating — skating for pleasure rather than competition — is the form most Canadians know first. On outdoor rinks, frozen ponds, or indoor public sessions, it is an activity available to all ages and abilities. It is also the gateway through which most competitive skaters enter the sport.',
    aspects: [
      'Public rink sessions: accessible, low-barrier entry to skating',
      'Outdoor and pond skating: a deeply Canadian winter tradition',
      'Family skating: multigenerational activity that connects communities',
      'Learn-to-skate programmes: structured introduction to the basics',
    ],
  },
  {
    number: '04',
    name: 'Artistic Skating',
    tag: 'Expression & Theatre',
    image: '/images/hero-skater.png',
    imageAlt: 'Skater demonstrating elegant athletic form on ice',
    description:
      'Artistic skating — sometimes called show skating or theatre on ice — prioritises narrative, spectacle, and collective performance over technical scoring. Productions combine skating with costumes, lighting, music, and storytelling, creating theatrical experiences that bring the sport to audiences who might never attend a competition.',
    aspects: [
      'Theatre on ice: full narrative productions with cast of skaters',
      'Show skating: shorter exhibition performances within a larger event',
      'Ice ballet: classical form with strict vocabulary borrowed from ballet',
      'Freestyle: solo artistic performance emphasising individual expression',
    ],
  },
]

export default function TypesPage() {
  return (
    <>
      <PageHero
        tag="Disciplines"
        title="Types of Skating"
        subtitle="From the intimate precision of figure skating to the raw power of speed skating — ice disciplines span a remarkable range of human movement."
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-24 md:pb-36 space-y-24 md:space-y-36">
        {disciplines.map((d, i) => (
          <ScrollReveal key={d.number} delay={50}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
              {/* Image */}
              <div className={`relative aspect-[4/3] overflow-hidden ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <Image
                  src={d.image}
                  alt={d.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,16,31,0.5)] to-transparent" />
                <div className="absolute top-6 left-6">
                  <span className="font-display text-[5rem] font-bold text-[rgba(184,212,240,0.07)] leading-none select-none">
                    {d.number}
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className={`flex flex-col gap-5 ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium">
                  {d.tag}
                </p>
                <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold text-[var(--ice)] leading-[1.1]">
                  {d.name}
                </h2>
                <p className="text-[var(--ice-dim)] leading-relaxed font-sans text-base md:text-lg font-light">
                  {d.description}
                </p>
                <ul className="mt-2 space-y-3">
                  {d.aspects.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[var(--silver)] text-sm font-sans">
                      <span className="text-[var(--soft-blue)] shrink-0 mt-0.5" aria-hidden="true">—</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </>
  )
}
