import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Interesting Skating Facts',
  description:
    'Fascinating facts about ice skating — from physics and history to Canadian records and surprising scientific discoveries about ice.',
}

const factGroups = [
  {
    category: 'Physics & Science',
    facts: [
      {
        number: '01',
        fact: 'A skate blade is typically only 3–4mm wide, yet supports an elite skater through jump landings that generate forces exceeding five times their body weight.',
      },
      {
        number: '02',
        fact: 'The triple axel requires 3.5 full rotations in approximately 0.6–0.7 seconds of air time — meaning the skater completes approximately five rotations per second at peak spin rate.',
      },
      {
        number: '03',
        fact: "Ice is unusual among materials in that it contracts as it cools — meaning a rink's ice actually becomes harder and faster at lower temperatures, unlike most solids.",
      },
      {
        number: '04',
        fact: 'The Zamboni floods the ice with hot water rather than cold because hot water bonds more effectively with the existing ice surface, creating a denser, harder result.',
      },
      {
        number: '05',
        fact: 'Figure skating blades have a hollow ground into the underside that creates two distinct edges — it is engaging and releasing these edges, not gripping flat, that allows all the movement on ice.',
      },
    ],
  },
  {
    category: 'History & Culture',
    facts: [
      {
        number: '06',
        fact: 'The earliest known ice skates — fashioned from animal bones — date back approximately 5,000 years and were found in Scandinavia and the Baltic region.',
      },
      {
        number: '07',
        fact: "Ice skating became Canada's national winter sport not by legislation, but through the sheer scale of its cultural presence — Canada has more recreational skaters per capita than any other nation.",
      },
      {
        number: '08',
        fact: 'The first indoor ice skating rink in North America — the Victoria Rink in Montreal — opened in 1862 and could accommodate 3,000 spectators.',
      },
      {
        number: '09',
        fact: 'Figure skating was among the first winter sports included in the Olympics, appearing at the 1908 London Games — originally a summer Olympic event — before being moved to the Winter Olympics.',
      },
      {
        number: '10',
        fact: 'The word "skating" derives from the Dutch "schaats," itself derived from an Old French word meaning "stilt" — reflecting the Dutch origin of early blade skate culture in Europe.',
      },
    ],
  },
  {
    category: 'Canada Specifically',
    facts: [
      {
        number: '11',
        fact: 'Canada maintains more outdoor skating rinks per capita than any other country — with thousands of municipally flooded rinks operating each winter across the country.',
      },
      {
        number: '12',
        fact: 'The Rideau Canal in Ottawa, when conditions allow, forms the largest naturally frozen skating surface in the world — stretching approximately 7.8km.',
      },
      {
        number: '13',
        fact: 'Skate Canada — the national governing body — was founded in 1887, making it one of the oldest sports organisations in the country.',
      },
      {
        number: '14',
        fact: 'Canada has won more Olympic medals in figure skating than any other country in the Western Hemisphere.',
      },
      {
        number: '15',
        fact: 'In regions of Northern Canada, communities have been flooding outdoor rinks for over a century — a practice that continues today and remains central to winter community life.',
      },
    ],
  },
  {
    category: 'Equipment & Materials',
    facts: [
      {
        number: '16',
        fact: "Elite figure skaters replace their blades every 1–2 seasons, not because the steel wears out, but because repeated sharpening gradually reduces the blade's height and alters its profile.",
      },
      {
        number: '17',
        fact: "Modern figure skating boots contain up to 40 layers of leather and synthetic materials — each chosen for specific properties of stiffness, flexibility, or thermal insulation.",
      },
      {
        number: '18',
        fact: 'The blade sharpening process removes approximately 0.01mm of steel per session on a correctly maintained blade — requiring exceptional precision from the blade technician.',
      },
      {
        number: '19',
        fact: 'Figure skating costumes must meet specific weight requirements — excessive ornamentation or heavy fabric is prohibited to prevent costume elements from affecting judged performance.',
      },
      {
        number: '20',
        fact: "A competition-quality pair of figure skating boots and blades can cost between $1,000 and $3,500 CAD — reflecting the precision manufacturing involved in each component.",
      },
    ],
  },
]

export default function FactsPage() {
  return (
    <>
      <PageHero
        tag="Did You Know"
        title="20 Facts About Skating"
        subtitle="From the physics of a triple axel to the cultural geography of Canadian winter, these facts illuminate the remarkable world beneath the blade."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col gap-20">
            {factGroups.map((group, gi) => (
              <ScrollReveal key={group.category} delay={gi * 60}>
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)]">
                      {group.category}
                    </h2>
                    <div className="flex-1 h-px bg-[var(--graphite)]" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {group.facts.map((item, fi) => (
                      <ScrollReveal key={item.number} delay={fi * 40}>
                        <div className="relative p-6 border border-[var(--graphite)] bg-[var(--navy-mid)] hover:border-[rgba(184,212,240,0.25)] transition-colors duration-300 group h-full">
                          <span
                            className="absolute top-4 right-4 font-display text-[3rem] font-bold leading-none select-none"
                            style={{ color: 'rgba(184,212,240,0.06)' }}
                            aria-hidden="true"
                          >
                            {item.number}
                          </span>
                          <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
                            Fact {item.number}
                          </p>
                          <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans relative z-10">
                            {item.fact}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
