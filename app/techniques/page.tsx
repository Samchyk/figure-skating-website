import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Techniques & Training',
  description: 'A deep look at figure skating techniques and training methods — from fundamental edges to complex jump mechanics and off-ice conditioning.',
}

const techniques = [
  {
    title: 'Edge Work',
    description: 'The foundation of all skating. Edges — inside and outside, forward and backward — are the primary tools through which a skater communicates with the ice. Every turn, spiral, and step sequence is built from the precise management of edge pressure and body alignment.',
    points: ['Inside and outside edge distinction', 'Edge pressure and lean angle', 'Flat vs. edged glide', 'Single and double edge transitions'],
  },
  {
    title: 'Jumps',
    description: 'The six canonical jumps — Axel, Lutz, Flip, Loop, Salchow, and Toe Loop — are differentiated by take-off edge and foot. Multiple rotation jumps require the simultaneous management of angular momentum, air position, and landing preparation.',
    points: ['Take-off edge and foot identification', 'Angular momentum and air position', 'Rotation speed management', 'Landing and check-out technique'],
  },
  {
    title: 'Spins',
    description: 'Spins require the skater to rotate on a single blade edge while maintaining a consistent axis. The camel, sit, and upright positions are the three canonical spin positions, each with distinct body geometry and balance requirements.',
    points: ['Entry edge and centering', 'Axis maintenance and centring', 'Position changes in spin', 'Rotation speed modulation'],
  },
  {
    title: 'Step Sequences',
    description: 'Step sequences are complex patterns of footwork — turns, steps, and edge changes executed in rhythm with the music. They demonstrate a skater\'s ice coverage, edge quality, and musical interpretation.',
    points: ['Turn types: three-turn, bracket, rocker, choctaw', 'Footwork patterns and ice coverage', 'Rhythmic connection to music', 'Transition quality and flow'],
  },
]

const trainingPillars = [
  {
    label: 'On-Ice Repetition',
    description: 'The bulk of technical development occurs through structured on-ice sessions. Elements are isolated, practised in progression, and eventually linked into programme contexts.',
  },
  {
    label: 'Off-Ice Conditioning',
    description: 'Strength training, plyometrics, flexibility work, and dance training all contribute to skating development. Jump training using harnesses and floor surfaces allows repetition without ice costs.',
  },
  {
    label: 'Ballet & Dance',
    description: 'Many skating programmes incorporate formal ballet training. The vocabulary of classical dance directly transfers to the posture, line, and musicality required in figure skating.',
  },
  {
    label: 'Video Analysis',
    description: 'Modern training uses slow-motion video analysis to identify technical errors invisible at full speed. Frame-by-frame review allows precise correction of take-off angles, air positions, and landing mechanics.',
  },
  {
    label: 'Mental Training',
    description: 'The psychological demands of competition — managing performance anxiety, recovering from falls, maintaining focus — are addressed through visualisation, mindfulness, and sports psychology.',
  },
  {
    label: 'Periodisation',
    description: 'Elite training follows periodised annual plans that build foundational fitness in off-season, peak technical work in pre-season, and manage load during competition season.',
  },
]

export default function TechniquesPage() {
  return (
    <>
      <PageHero
        tag="The Craft"
        title="Techniques & Training"
        subtitle="The language of skating is written in edges, angles, and air — a vocabulary built through years of disciplined practice."
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-24 md:pb-36">
        {/* Hero image */}
        <ScrollReveal>
          <div className="relative aspect-[21/8] overflow-hidden mb-20">
            <Image
              src="/images/training.png"
              alt="Figure skater in training at the edge of a rink"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(7,16,31,0.5)] to-transparent" />
          </div>
        </ScrollReveal>

        {/* Core techniques */}
        <ScrollReveal className="mb-6">
          <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">Core Elements</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--ice)] mb-14">Fundamental Techniques</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--graphite)] mb-24 md:mb-36">
          {techniques.map((t, i) => (
            <ScrollReveal key={t.title} delay={i * 60}>
              <div className="bg-[var(--navy)] p-8 md:p-10 h-full">
                <h3 className="font-display text-xl font-bold text-[var(--soft-blue)] mb-3">{t.title}</h3>
                <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans mb-5">{t.description}</p>
                <ul className="space-y-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[var(--silver)] text-sm font-sans">
                      <span className="text-[var(--soft-blue)] shrink-0" aria-hidden="true">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Training pillars */}
        <ScrollReveal className="mb-6">
          <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">Preparation</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--ice)] mb-14">Training Pillars</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainingPillars.map((p, i) => (
            <ScrollReveal key={p.label} delay={i * 60}>
              <div className="bg-[var(--navy-mid)] p-7 border border-[var(--graphite)] hover-lift h-full">
                <h3 className="font-display text-lg font-bold text-[var(--ice)] mb-3">{p.label}</h3>
                <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">{p.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </>
  )
}
