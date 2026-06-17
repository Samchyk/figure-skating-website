import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Ice Conditions & Rinks',
  description:
    'Understanding ice conditions — from indoor arena ice to natural outdoor ponds — and how different surfaces affect skating technique and safety.',
}

const rinkTypes = [
  {
    type: 'Indoor Arena Ice',
    description:
      'Manufactured from purified, de-aerated water laid in multiple thin passes over a refrigerated slab. Highly consistent, maintained at controlled temperatures, and resurfaced on a regular schedule. The standard surface for competitive skating.',
    characteristics: [
      'Temperature: –3°C to –5°C (figure skating)',
      'Depth: 3–5cm total ice depth',
      'Resurfaced every 30–60 minutes during sessions',
      'Uniform hardness across the surface',
      'White-painted base layer for visibility',
    ],
    image: '/images/rink-aerial.png',
    imageAlt: 'Aerial view of an indoor skating rink',
  },
  {
    type: 'Outdoor Flooded Rinks',
    description:
      'Flooded by municipal programs or volunteers using hoses or flood trucks on prepared surfaces. Dependent on sustained freezing temperatures to build up adequate ice depth. The most common recreational skating surface in Canada.',
    characteristics: [
      'Ice depth: 8–15cm when properly built',
      'Quality varies with temperature fluctuations',
      'No mechanical refrigeration',
      'Subject to snowfall, sun, and wind effects',
      'Often maintained by community volunteers',
    ],
    image: '/images/outdoor-rink.png',
    imageAlt: 'Outdoor natural ice rink in winter landscape',
  },
  {
    type: 'Natural Ice (Ponds & Lakes)',
    description:
      'Formed naturally by sustained freezing of bodies of water. Variable in quality, depth, and safety. Requires careful assessment before use. The oldest skating surface type and the foundation of Canadian skating culture.',
    characteristics: [
      'Safe minimum depth: 10cm for single skater',
      'Quality varies by location and conditions',
      'Contains air pockets, organic matter, minerals',
      'Surface affected by temperature and sunlight',
      'Requires safety assessment before each use',
    ],
    image: '/images/ice-texture.png',
    imageAlt: 'Macro view of natural ice surface texture',
  },
]

const iceQualityGuide = [
  {
    indicator: 'Clear blue-green ice',
    meaning: 'Strongest, safest natural ice — indicates dense, well-frozen structure without air inclusions.',
    safety: 'good',
  },
  {
    indicator: 'White or opaque ice',
    meaning: 'Weaker than clear ice — air pockets reduce structural integrity. Less reliable for bearing weight.',
    safety: 'caution',
  },
  {
    indicator: 'Gray or mottled ice',
    meaning: 'Indicates water saturation beneath the ice layer or partially melted structure. Avoid.',
    safety: 'danger',
  },
  {
    indicator: 'Dark patches',
    meaning: 'May indicate thin ice or open water beneath. Do not approach or skate over dark patches.',
    safety: 'danger',
  },
  {
    indicator: 'Cracking sounds',
    meaning: 'Ice flexing under load — normal to some degree, but sustained cracking suggests inadequate depth.',
    safety: 'caution',
  },
  {
    indicator: 'Water on surface',
    meaning: 'Surface water often indicates melting or refreezing transition. Assess depth carefully.',
    safety: 'caution',
  },
]

const safetyColors: Record<string, string> = {
  good: 'text-[#7dd3b8] border-[#7dd3b8]/30',
  caution: 'text-[#f0c060] border-[#f0c060]/30',
  danger: 'text-[#e07070] border-[#e07070]/30',
}

const safetyBg: Record<string, string> = {
  good: 'bg-[#7dd3b8]/05',
  caution: 'bg-[#f0c060]/05',
  danger: 'bg-[#e07070]/05',
}

export default function IceConditionsPage() {
  return (
    <>
      <PageHero
        tag="Ice & Rinks"
        title="Understanding the Surface"
        subtitle="Ice is not a single, uniform thing — it exists on a spectrum from the engineered precision of an indoor rink to the wild variability of a frozen Canadian lake."
      />

      {/* Rink types */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollReveal className="mb-14">
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold text-[var(--ice)] text-balance">
              Three Types of Ice
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-10">
            {rinkTypes.map((rink, i) => (
              <ScrollReveal key={rink.type} delay={i * 70}>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 border border-[var(--graphite)] overflow-hidden">
                  {/* Image */}
                  <div className="lg:col-span-2 relative aspect-video lg:aspect-auto lg:min-h-[280px]">
                    <Image
                      src={rink.image}
                      alt={rink.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--navy)] opacity-30 hidden lg:block" aria-hidden="true" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] to-transparent opacity-50 lg:hidden" aria-hidden="true" />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-3 p-7 md:p-10 flex flex-col gap-5">
                    <div>
                      <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                        Surface Type {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)]">
                        {rink.type}
                      </h3>
                    </div>
                    <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">
                      {rink.description}
                    </p>
                    <div className="flex flex-col gap-1.5 mt-2">
                      {rink.characteristics.map((c) => (
                        <div key={c} className="flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full bg-[var(--soft-blue)] mt-2 shrink-0" aria-hidden="true" />
                          <span className="text-[var(--silver)] text-sm font-sans">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ice quality guide */}
      <section className="py-20 bg-[var(--navy-mid)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollReveal className="mb-12">
            <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
              Natural Ice Assessment
            </p>
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold text-[var(--ice)] text-balance max-w-xl">
              Reading Ice Before You Skate
            </h2>
            <p className="mt-4 text-[var(--ice-dim)] text-base font-sans leading-relaxed max-w-2xl">
              Experienced skaters and outdoor enthusiasts develop the ability to assess natural ice visually and by feel. The following indicators provide a starting framework — but never substitute a visual assessment for actual ice thickness measurement.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {iceQualityGuide.map((item) => (
              <ScrollReveal key={item.indicator}>
                <div
                  className={`p-6 border ${safetyColors[item.safety]} ${safetyBg[item.safety]}`}
                  style={{ borderColor: undefined }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.safety === 'good'
                          ? 'bg-[#7dd3b8]'
                          : item.safety === 'caution'
                          ? 'bg-[#f0c060]'
                          : 'bg-[#e07070]'
                      }`}
                      aria-hidden="true"
                    />
                    <p className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium text-[var(--silver)]">
                      {item.safety === 'good' ? 'Safe' : item.safety === 'caution' ? 'Caution' : 'Danger'}
                    </p>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ice)] mb-2">
                    {item.indicator}
                  </h3>
                  <p className="text-[var(--silver)] text-sm leading-relaxed font-sans">
                    {item.meaning}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-10">
            <div className="border border-[rgba(224,112,112,0.3)] bg-[rgba(224,112,112,0.04)] p-6">
              <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                Important Safety Notice
              </p>
              <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">
                Never skate alone on natural ice. Always confirm ice thickness by drilling test holes at multiple points before skating. The safe minimum for a single adult skater is 10cm (4 inches) of clear ice. Do not skate on ice you have not personally verified or that has not been certified by municipal authorities.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
