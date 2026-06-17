import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'What Is Figure Skating',
  description:
    'A comprehensive introduction to figure skating — what it is, what makes it unique, and why it occupies a special place in Canadian culture and sport.',
}

export default function WhatIsSkatingPage() {
  return (
    <>
      <PageHero
        tag="Introduction"
        title="What is Figure Skating?"
        subtitle="A discipline that fuses athletic mastery with artistic expression — performed on one of the most unforgiving surfaces in sport."
      />

      <article className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-24 md:pb-36">
        {/* Intro image */}
        <ScrollReveal>
          <div className="relative aspect-[21/9] overflow-hidden mb-20 md:mb-28">
            <Image
              src="/images/hero-skater.png"
              alt="Figure skater in motion demonstrating grace and power"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(7,16,31,0.6)] to-transparent" />
          </div>
        </ScrollReveal>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 lg:gap-24">
          <div className="space-y-14">
            <ScrollReveal>
              <Section title="Defining the Discipline">
                <p>
                  Figure skating is an ice sport in which individuals, pairs, or groups perform on ice skates, executing a programme of jumps, spins, step sequences, and other elements to musical accompaniment. Unlike purely objective sports, figure skating is assessed by a panel of judges who evaluate both technical content and artistic presentation — a duality that gives the sport its distinctive character.
                </p>
                <p className="mt-4">
                  The name &ldquo;figure skating&rdquo; derives from the compulsory figures once required in competition: precise patterns traced by skaters on the ice, executed in silence and assessed entirely on their geometrical accuracy. Though compulsory figures were removed from international competition in the late 20th century, they remain central to the training methodology of the sport and the historical development of technique.
                </p>
              </Section>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <Section title="The Physical Demands">
                <p>
                  Figure skating makes extraordinary demands on the human body. At its highest levels, it requires the explosive power of a sprinter for jump take-offs, the rotational speed of a gymnast, the sustained endurance of a middle-distance runner, and the fine-motor precision of a concert musician — all combined within a four-minute competitive programme.
                </p>
                <p className="mt-4">
                  The ice surface introduces additional complexity: it provides dramatically less friction than any natural terrain, meaning that balance — normally managed unconsciously — must become a deliberate, continuous act. Every movement on ice carries consequence, demanding proprioceptive awareness that takes years to develop.
                </p>
              </Section>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <Section title="Artistic Interpretation">
                <p>
                  What distinguishes figure skating from purely athletic disciplines is the requirement for artistry. Skaters must interpret music — not merely skate to it, but embody it. Choreography, expression, and the seamless connection between musical phrase and physical movement are evaluated alongside jump difficulty and spin speed.
                </p>
                <p className="mt-4">
                  This artistic dimension gives skating a cultural breadth unusual in sport. The vocabulary of ballet, contemporary dance, and theatrical performance all find expression on ice. Skaters work with choreographers, coaches, and musical directors to develop programmes that are athletic achievements and artistic statements simultaneously.
                </p>
              </Section>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <Section title="Competitive Structure">
                <p>
                  Modern figure skating competition is organised into two programmes: the short programme, a compact performance of required elements lasting approximately two and a half minutes; and the free skate, a longer programme of the skater&apos;s choosing, lasting four minutes for women and four and a half minutes for men.
                </p>
                <p className="mt-4">
                  Each element is assessed using the Grade of Execution (GOE) system, which awards or deducts points based on the quality of execution. A separate component score evaluates skating skills, transitions, performance, composition, and interpretation. The sum of these scores determines placement.
                </p>
              </Section>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <ScrollReveal delay={150} className="space-y-8">
            <div className="bg-[var(--navy-light)] p-8 border-l-2 border-[var(--soft-blue)]">
              <h3 className="font-display text-lg font-bold text-[var(--ice)] mb-4">Key Elements</h3>
              <ul className="space-y-3">
                {['Jumps & Rotations', 'Spins', 'Step Sequences', 'Spiral Sequences', 'Lifts (Pairs)', 'Compulsory Figures (Historical)', 'Free Dance (Ice Dance)'].map((el) => (
                  <li key={el} className="flex items-start gap-3 text-[var(--ice-dim)] text-sm font-sans">
                    <span className="text-[var(--soft-blue)] mt-0.5" aria-hidden="true">—</span>
                    {el}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/skater-spin.png"
                alt="Skater performing a spin with light trails"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 400px"
              />
            </div>

            <div className="bg-[var(--navy-light)] p-8">
              <h3 className="font-display text-lg font-bold text-[var(--ice)] mb-4">The Scoring System</h3>
              <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">
                Since the early 2000s, figure skating has used the International Judging System (IJS), which replaced the older 6.0 system. IJS awards specific points for each element based on its base value and grade of execution, producing a more transparent and granular assessment of competitive performance.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </article>
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)] mb-5 pb-4 border-b border-[var(--graphite)]">
        {title}
      </h2>
      <div className="text-[var(--ice-dim)] leading-relaxed font-sans text-base md:text-lg font-light">
        {children}
      </div>
    </div>
  )
}
