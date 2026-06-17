import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'History of Skating in Canada',
  description:
    'Explore the rich history of ice skating in Canada — from Indigenous peoples on frozen waterways to world-class arenas and Olympic champions.',
}

const timeline = [
  {
    era: 'Pre-Contact',
    period: 'Before 1500',
    title: 'The First Skaters',
    body: 'Indigenous peoples across what is now Canada used the frozen waterways of winter for travel and subsistence long before the arrival of Europeans. Bone and wood implements have been found at archaeological sites across the northern regions, pointing to early sliding technologies adapted for movement across ice.',
  },
  {
    era: 'Colonial Period',
    period: '1600s – 1700s',
    title: 'European Influence',
    body: 'European settlers — particularly from the Netherlands and Britain — brought iron-bladed skates to North America. In New France and the British colonies, skating quickly moved beyond purely utilitarian travel into leisure activity. Officers of the British garrison in Quebec City are recorded as skating on the Plains of Abraham in the early 1700s.',
  },
  {
    era: 'Confederation Era',
    period: '1800s',
    title: 'A National Pastime Emerges',
    body: 'The 19th century saw skating become a defining Canadian leisure practice. The Victoria Skating Club in Montreal, founded in 1863, was among the first in North America. Indoor rinks began appearing in major cities by the 1870s, dramatically extending the skating season and enabling a more formal, competitive culture to develop.',
  },
  {
    era: 'Organized Sport',
    period: '1900s – 1940s',
    title: 'Competition and Codification',
    body: 'The early 20th century saw Canadian skating organisations emerge to govern competition and establish standards. Canadian skaters began competing internationally, and the country produced its first Olympic representatives in figure skating. The interwar period saw increased professionalisation of training and the construction of dedicated skating facilities in cities across the country.',
  },
  {
    era: 'Post-War Growth',
    period: '1950s – 1980s',
    title: 'Golden Age of Canadian Figure Skating',
    body: 'The post-war decades produced an extraordinary generation of Canadian figure skaters. Technical innovation in training, improvements in boot and blade design, and increased institutional support through Skate Canada transformed the country into a global power in figure skating. Television brought the sport to a mass audience, dramatically increasing participation.',
  },
  {
    era: 'Modern Era',
    period: '1990s – Present',
    title: 'World Stage and Cultural Legacy',
    body: "Canada's skating tradition continues to evolve in the modern era. The sport has diversified, with speed skating, synchronized skating, and ice dance each commanding dedicated communities and resources. Canada's relationship with ice — as infrastructure, as playground, and as arena — remains unique among nations and continues to define a significant dimension of national cultural identity.",
  },
]

export default function HistoryPage() {
  return (
    <>
      <PageHero
        tag="Heritage"
        title="A Nation Forged on Ice"
        subtitle="The history of skating in Canada is inseparable from the history of the country itself — woven into geography, culture, and identity across more than three centuries."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-start">
            {/* Image column */}
            <ScrollReveal className="lg:col-span-2 lg:sticky lg:top-28">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/outdoor-rink.png"
                  alt="Outdoor Canadian ice rink surrounded by snow-covered pines"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent opacity-50" />
              </div>
              <div className="mt-8 p-6 border border-[var(--graphite)] bg-[var(--navy-mid)]">
                <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                  Did You Know
                </p>
                <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans">
                  Canada has more outdoor skating rinks per capita than any other country in the world — a legacy of municipal flood programs that date back to the early 20th century.
                </p>
              </div>
            </ScrollReveal>

            {/* Timeline column */}
            <div className="lg:col-span-3 flex flex-col">
              {timeline.map((item, i) => (
                <ScrollReveal key={item.era} delay={i * 60}>
                  <div className="relative pl-8 pb-14 border-l border-[var(--graphite)] last:border-l-0 last:pb-0">
                    {/* Node */}
                    <div
                      className="absolute -left-[5px] top-1 size-2.5 rounded-full bg-[var(--soft-blue)]"
                      aria-hidden="true"
                    />
                    <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-1">
                      {item.era} &mdash; {item.period}
                    </p>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--ice)] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[var(--ice-dim)] leading-relaxed font-sans text-base">{item.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-20 bg-[var(--navy-mid)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <p
                className="font-display text-[clamp(1.5rem,4vw,2.8rem)] font-bold text-[var(--ice)] leading-[1.2] text-balance"
              >
                &ldquo;In no other country does the relationship between a people and a frozen surface run so deep, or carry such collective meaning.&rdquo;
              </p>
              <p className="mt-6 text-[var(--silver)] text-sm tracking-wide font-sans uppercase">
                Canadian Sports Historian
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
