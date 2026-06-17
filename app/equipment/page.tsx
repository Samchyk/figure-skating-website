import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Ice Skating Equipment Guide',
  description:
    'A comprehensive guide to figure skating equipment — blades, boots, protective gear, and how to choose and care for your skating kit.',
}

const equipmentSections = [
  {
    title: 'The Blade',
    subtitle: 'Precision-engineered steel',
    body: `The figure skating blade is a highly refined piece of precision engineering. Typically 3–4mm wide and made from hardened stainless steel, the blade runs from approximately the ball of the foot to the heel, with a slight elevation at the toe and heel ends.

The underside of the blade features the hollow grind — a concave channel that creates two distinct edges: the inside edge (toward the arch of the foot) and the outside edge (toward the little toe). Skilled skaters engage these edges independently to execute turns, spins, and directional changes.

At the front of the blade is the toe pick — a series of serrated teeth used for launching jumps and executing certain spins. The toe pick is specific to figure skating and recreational figure skates; hockey and speed skating blades do not have it.

The rocker — the curved profile of the blade from heel to toe — determines the turning radius available to the skater and is matched to the discipline and technique style. Figure skating blades have a more pronounced rocker than hockey blades, enabling the tight turns and edge changes required in the sport.`,
    specs: [
      { label: 'Material', value: 'Hardened stainless steel' },
      { label: 'Width', value: '3–4mm' },
      { label: 'Hollow depth', value: '3/8" to 1" radius' },
      { label: 'Maintenance', value: 'Sharpen every 8–12 hours of use' },
    ],
  },
  {
    title: 'The Boot',
    subtitle: 'Support, fit, and break-in',
    body: `The figure skating boot provides the ankle support and energy transfer essential for jumps, landings, and sustained edge work. Professional-grade boots are typically constructed from multiple layers of leather — inside and outside — with additional stiffening materials and a heat-moldable liner that conforms to the individual foot.

Stiffness is graded on a scale from 1 (soft, beginner) to 100 (competition). Beginner skaters require flexible boots that allow the ankle to move freely while still providing adequate support. Advanced and elite skaters use very stiff boots that transfer power directly from the leg into the blade without energy loss.

Boot sizing differs from street shoe sizing; most manufacturers run a size down from standard. Proper fit should allow one finger width of space at the heel, with no side-to-side movement of the heel or ankle. The toes should barely brush the front of the boot.

Break-in is one of the most important — and most underappreciated — aspects of new figure skating boots. High-quality leather boots require 10–30 hours of ice time to fully conform to the foot and soften appropriately. Modern synthetic boots reduce break-in time but sacrifice some of the custom fit achieved with leather.`,
    specs: [
      { label: 'Material', value: 'Leather or synthetic' },
      { label: 'Stiffness range', value: '1 (beginner) – 100 (elite)' },
      { label: 'Break-in', value: '10–30 hours' },
      { label: 'Replacement', value: 'Every 1–3 seasons at competitive level' },
    ],
  },
  {
    title: 'Protective Gear',
    subtitle: 'For beginners and recreational skaters',
    body: `While elite skaters rarely wear protective equipment beyond their skates, beginners and recreational skaters benefit significantly from appropriate protective gear. Falls are an expected part of learning and recreational skating — the question is whether they result in injury.

A properly fitted helmet is non-negotiable for children and strongly recommended for all adults learning to skate. Hockey-style or multi-sport helmets provide the coverage needed for typical skating falls, which often involve backward impacts to the back of the head.

Wrist guards with rigid plastic inserts prevent hyperextension and fractures — the most common skating injury among adults. The instinct to break a fall with extended arms places the wrists under extreme load, and the protective insert dissipates this force.

Knee and elbow pads add comfort and protection for recreational outdoor skating, where ice conditions may be less predictable than an arena surface. Hip protectors are available for older adults, for whom a fall on ice carries greater risk of hip fracture.`,
    specs: [
      { label: 'Critical items', value: 'Helmet, wrist guards' },
      { label: 'Recommended', value: 'Knee pads, elbow pads' },
      { label: 'Consider', value: 'Hip protectors (older adults)' },
      { label: 'Helmet fit', value: '2 fingers above eyebrows, level' },
    ],
  },
  {
    title: 'Care and Maintenance',
    subtitle: 'Protecting your investment',
    body: `Ice skates represent a significant investment and require consistent care to maintain performance and longevity. The most important maintenance task is blade sharpening — a blade that has lost its hollow or developed burrs will not hold edges, reducing performance and increasing fall risk.

Blades should be sharpened approximately every 8–12 hours of use for recreational skaters, more frequently for competitive or intensive training use. Sharpening should be performed by a trained blade technician using a dedicated sharpening wheel; improper sharpening destroys the hollow profile and can remove more steel than necessary.

After every skating session, blades should be dried thoroughly with a soft cloth to prevent rust. Blade guards — hard plastic covers — are used when walking on hard surfaces off the ice. Soakers — soft absorbent covers — are placed on blades when stored in a bag to absorb residual moisture.

Boots should be allowed to dry thoroughly after skating, ideally removed and left to air for at least 24 hours between sessions. Packing damp boots directly into a bag promotes mould growth in the liner. Boot laces should be replaced when they show signs of fraying.`,
    specs: [
      { label: 'Sharpen interval', value: 'Every 8–12 hours on ice' },
      { label: 'Post-skate', value: 'Dry blades immediately' },
      { label: 'Storage', value: 'Soakers on blade, boot open to air' },
      { label: 'Boot lifespan', value: '3–5 years recreational' },
    ],
  },
]

export default function EquipmentPage() {
  return (
    <>
      <PageHero
        tag="Equipment"
        title="The Tools of Ice"
        subtitle="Understanding your equipment deepens your connection to the sport and helps you make informed decisions at every stage of your skating journey."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Hero image */}
          <ScrollReveal className="mb-20">
            <div className="relative aspect-[21/9] overflow-hidden">
              <Image
                src="/images/skate-equipment.png"
                alt="Figure skating boots and blades on a dark surface"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)] via-transparent to-[var(--navy)] opacity-40" />
            </div>
          </ScrollReveal>

          {/* Equipment sections */}
          <div className="flex flex-col gap-24">
            {equipmentSections.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 50}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
                  {/* Heading */}
                  <div className="lg:col-span-1">
                    <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                      0{i + 1}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--ice)] leading-tight mb-2">
                      {section.title}
                    </h2>
                    <p className="text-[var(--silver)] text-sm font-sans italic">{section.subtitle}</p>

                    {/* Specs */}
                    <div className="mt-8 flex flex-col gap-3">
                      {section.specs.map((spec) => (
                        <div key={spec.label} className="flex gap-3 items-start">
                          <span className="text-[var(--soft-blue)] text-[11px] tracking-wide uppercase font-sans font-semibold w-28 shrink-0 pt-0.5">
                            {spec.label}
                          </span>
                          <span className="text-[var(--ice-dim)] text-sm font-sans">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Body text */}
                  <div className="lg:col-span-2">
                    <div className="prose-custom">
                      {section.body.trim().split('\n\n').map((para, pi) => (
                        <p
                          key={pi}
                          className="text-[var(--ice-dim)] leading-relaxed font-sans text-base mb-5 last:mb-0"
                        >
                          {para.trim()}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {i < equipmentSections.length - 1 && (
                  <div className="mt-12 h-px bg-gradient-to-r from-[var(--graphite)] via-[rgba(184,212,240,0.12)] to-[var(--graphite)]" aria-hidden="true" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
