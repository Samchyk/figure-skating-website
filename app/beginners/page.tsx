import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Beginner Guide to Ice Skating',
  description:
    "Everything you need to know before stepping onto the ice for the first time — from choosing equipment to your first hour on skates.",
}

const steps = [
  {
    step: '01',
    title: 'Before You Arrive',
    items: [
      {
        heading: 'Choose the right session',
        body: 'Look for "public skating" or "learn to skate" sessions at your local rink — not open hockey or figure skating practice. These sessions move at a slower pace and are appropriate for all levels.',
      },
      {
        heading: 'Dress appropriately',
        body: 'Dress in warm, comfortable layers you can move freely in. Avoid bulky coats that restrict arm movement. Mittens or thick gloves are essential — hands touch the ice regularly when learning. Tuck pant legs into socks to prevent laces catching.',
      },
      {
        heading: 'Rental skates',
        body: "For a first session, rental skates at the rink are a practical choice. Ensure they are properly fitted — your heel should not lift when you walk. Ask rink staff for assistance. Don't start with blades too loose; ankle support is important for beginners.",
      },
    ],
  },
  {
    step: '02',
    title: 'Getting on the Ice',
    items: [
      {
        heading: 'Step through the gate slowly',
        body: 'The transition from rubber matting to ice is where many beginners first fall. Step through the gate deliberately, placing both feet flat on the ice before releasing the gate handle.',
      },
      {
        heading: 'Stand at the boards',
        body: "Hold the boards — the wall at the edge of the rink — and get a feel for the surface. Bend your knees slightly; a straight-legged posture is the primary cause of beginner falls. Your weight should be over the balls of your feet, not the heels.",
      },
      {
        heading: 'Find your balance point',
        body: 'With bent knees, feel for the balance point where neither edge digs into the ice. Your ankles should be upright — leaning inward or outward will cause the edges to catch. Arms out at your sides help with balance.',
      },
    ],
  },
  {
    step: '03',
    title: 'Your First Movements',
    items: [
      {
        heading: 'Walking on ice',
        body: 'Before gliding, practise "walking" on ice — lifting each foot and placing it down deliberately. This feels awkward but builds the proprioceptive awareness you need. Walk along the boards initially, then try away from them.',
      },
      {
        heading: 'First glide',
        body: 'Push gently sideways with one foot while gliding on the other. Keep your knees bent and your eyes forward (not down). You will naturally begin to glide; do not try to go fast — let the motion find its own pace.',
      },
      {
        heading: 'Learning to stop',
        body: 'The snowplow stop: push both heels outward simultaneously, forming a V-shape with the blades. This digs the inside edges into the ice, creating resistance. Practise this early — knowing how to stop removes anxiety about speed.',
      },
    ],
  },
  {
    step: '04',
    title: 'Your First Session',
    items: [
      {
        heading: 'Expect to fall',
        body: 'Every beginner falls. Every experienced skater fell far more. The correct attitude is to expect falls and focus on recovering safely rather than avoiding them. Wear appropriate protective gear and do not be deterred by a fall.',
      },
      {
        heading: 'Session length',
        body: "A 45–60 minute first session is typically ideal. Skating uses muscles that are rarely engaged in normal daily activity, and fatigue contributes directly to falls and injury risk. End the session before you are exhausted — you'll progress faster.",
      },
      {
        heading: 'Focus on one thing at a time',
        body: "Don't try to learn to turn, stop, and go backward in your first session. Pick one skill — gliding confidently away from the boards — and make that your single goal. Mastery of fundamentals is far more valuable than premature exposure to advanced techniques.",
      },
    ],
  },
]

const progression = [
  { level: 'Sessions 1–3', skills: 'Standing on ice, basic gliding, snowplow stop' },
  { level: 'Sessions 4–8', skills: 'Consistent gliding, two-foot turn, backward march' },
  { level: 'Sessions 9–15', skills: 'Forward crossovers, backward gliding, hockey stop' },
  { level: 'Sessions 16–30', skills: 'Edge control, mohawks, basic spinning' },
  { level: '30+ Sessions', skills: 'Jumps begin, advanced footwork, programme elements' },
]

export default function BeginnersPage() {
  return (
    <>
      <PageHero
        tag="Beginners"
        title="Your First Steps on Ice"
        subtitle="There is no wrong time to start skating. This guide takes you from choosing your equipment to your first confident glide, step by step."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Step-by-step guide */}
          <div className="flex flex-col gap-20 mb-24">
            {steps.map((section, si) => (
              <ScrollReveal key={section.step} delay={si * 50}>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-16">
                  <div className="lg:col-span-1 flex flex-col">
                    <p
                      className="font-display font-bold leading-none select-none mb-4"
                      style={{ fontSize: 'clamp(3rem,7vw,5rem)', color: 'rgba(184,212,240,0.12)' }}
                      aria-hidden="true"
                    >
                      {section.step}
                    </p>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)] text-balance">
                      {section.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-5">
                    {section.items.map((item) => (
                      <div
                        key={item.heading}
                        className="border-t-2 border-[var(--soft-blue)] pt-5"
                      >
                        <h3 className="font-display text-base font-bold text-[var(--ice)] mb-2">
                          {item.heading}
                        </h3>
                        <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Progression table */}
          <ScrollReveal>
            <div className="border border-[var(--graphite)] overflow-hidden">
              <div className="bg-[var(--navy-mid)] px-8 py-5 border-b border-[var(--graphite)]">
                <h2 className="font-display text-2xl font-bold text-[var(--ice)]">
                  Typical Skill Progression
                </h2>
                <p className="text-[var(--silver)] text-sm font-sans mt-1">
                  Individual progress varies — these are general benchmarks, not strict timelines.
                </p>
              </div>
              <div className="divide-y divide-[var(--graphite)]">
                {progression.map((row, i) => (
                  <div
                    key={row.level}
                    className="grid grid-cols-1 md:grid-cols-3 px-8 py-5 gap-2 md:gap-8 hover:bg-[var(--navy-mid)] transition-colors duration-200"
                  >
                    <div>
                      <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.3em] uppercase font-sans font-medium mb-1">
                        Stage {i + 1}
                      </p>
                      <p className="font-display text-lg font-bold text-[var(--ice)]">{row.level}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-[var(--ice-dim)] text-sm font-sans leading-relaxed">{row.skills}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Image + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
            <ScrollReveal>
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src="/images/blade-ice.png"
                  alt="Ice skate blade gliding on ice"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="flex flex-col justify-center gap-5 p-8 bg-[var(--navy-mid)] border border-[var(--graphite)]">
                <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium">
                  Next Steps
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)] text-balance">
                  Ready to go deeper?
                </h3>
                <p className="text-[var(--ice-dim)] text-sm font-sans leading-relaxed">
                  Once you have the basics, explore our techniques guide for a deeper look at the skills and mechanics that separate intermediate from advanced skating.
                </p>
                <div className="flex gap-4 flex-wrap">
                  <Link
                    href="/techniques"
                    className="inline-flex items-center gap-2 bg-[var(--soft-blue)] text-[var(--navy)] font-sans font-semibold text-sm px-6 py-3 hover:bg-[var(--ice)] transition-colors duration-200"
                  >
                    Techniques Guide &rarr;
                  </Link>
                  <Link
                    href="/safety"
                    className="inline-flex items-center gap-2 border border-[var(--graphite)] text-[var(--ice-dim)] font-sans text-sm px-6 py-3 hover:border-[var(--soft-blue)] hover:text-[var(--soft-blue)] transition-colors duration-200"
                  >
                    Safety Guide
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
