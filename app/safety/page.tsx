import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Safety & Preparation',
  description:
    'Essential safety guidelines for ice skating — from protective equipment and falling technique to rink etiquette and emergency procedures.',
}

const safetyCategories = [
  {
    title: 'Protective Equipment',
    items: [
      {
        heading: 'Helmet',
        body: 'A properly fitted hockey-style or multi-sport helmet is the single most important piece of protective equipment for any skater. Head impacts on ice are common among beginners and can cause serious injury. The helmet must sit level on the head with the front edge two fingers above the eyebrows.',
      },
      {
        heading: 'Wrist Guards',
        body: 'The instinctive reaction to a fall is to extend the hands — placing the wrists at high risk. Wrist guards with hard plastic inserts prevent the hyperextension and fractures that are among the most common skating injuries.',
      },
      {
        heading: 'Knee and Elbow Pads',
        body: 'Recommended for all beginners and for recreational skaters on outdoor surfaces. Knee impacts on ice can be damaging, and elbow pads reduce bruising and abrasion risk from lateral falls.',
      },
      {
        heading: 'Appropriate Footwear',
        body: 'Skates must fit properly — too loose and the ankle has no support; too tight and circulation is compromised. The ankle should be firmly held with no side-to-side movement. Blades must be sharpened correctly; dull blades are a primary cause of falls among recreational skaters.',
      },
    ],
  },
  {
    title: 'Falling and Recovery',
    items: [
      {
        heading: 'Learning to Fall Safely',
        body: 'Every skater should learn to fall before learning to skate with confidence. The correct technique: bend the knees as you begin to lose balance, keep your hands close to your body or cross them over your chest, and aim to land on the padded fleshy parts of the hip and thigh. Never fall backwards with arms extended.',
      },
      {
        heading: 'Getting Up Correctly',
        body: 'Roll onto your hands and knees first. Place one foot flat on the ice, then the other, positioning both feet beneath you before rising. Do not push up from a kneeling position — this places significant stress on the knee joint and is unstable on ice.',
      },
      {
        heading: 'When Others Fall Near You',
        body: 'Stop immediately if someone falls in your path. Do not attempt to jump over a fallen skater. Move clear of the fall zone and remain stationary until the area is clear before resuming skating.',
      },
    ],
  },
  {
    title: 'Rink Etiquette and Rules',
    items: [
      {
        heading: 'Direction of Skating',
        body: 'All public skating sessions have a designated direction — typically counterclockwise — indicated by signage. Skating against the direction of traffic creates serious collision risk.',
      },
      {
        heading: 'Speed and Distance',
        body: 'Maintain sufficient distance from other skaters to allow reaction time. Skating at high speed in a crowded public session is inappropriate and dangerous. Speed is appropriate only in designated areas or sessions.',
      },
      {
        heading: 'Children and Assistive Devices',
        body: 'Skating aids and guides are appropriate for young children. Adults supervising children must remain close and attentive. Children should wear helmets at all times regardless of skill level.',
      },
      {
        heading: 'Attention on the Ice',
        body: 'Avoid using phones or other distracting devices while skating. Awareness of the skaters around you is a fundamental safety requirement.',
      },
    ],
  },
  {
    title: 'Environment and Conditions',
    items: [
      {
        heading: 'Outdoor Ice Assessment',
        body: 'Natural ice must be assessed carefully before skating. Minimum safe ice thickness for a single adult skater is 10cm (4 inches), confirmed by drilling test holes at multiple points. Always skate near the shore first; never skate alone on natural ice.',
      },
      {
        heading: 'Ice Quality',
        body: "Avoid skating on ice with visible cracks, opaque white patches (indicating air pockets), or areas of discolouration. These indicate structural weakness. Clear blue-green ice is strongest; white or gray ice is weaker. If you're unsure, don't skate.",
      },
      {
        heading: 'Emergency Ice Rescue',
        body: "If someone breaks through ice, do not approach directly — your weight may cause further ice failure. Extend a rope, belt, branch, or piece of clothing. Call emergency services immediately. If you fall through, spread your arms on the ice surface, kick your legs to the surface, and pull yourself out horizontally.",
      },
    ],
  },
]

export default function SafetyPage() {
  return (
    <>
      <PageHero
        tag="Safety"
        title="Skate Smart, Skate Safe"
        subtitle="Skating is a safe and rewarding activity when approached with proper preparation, appropriate equipment, and respect for shared ice environments."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Intro callout */}
          <ScrollReveal>
            <div className="glass border border-[rgba(184,212,240,0.12)] p-8 mb-16 max-w-3xl">
              <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
                Important Note
              </p>
              <p className="text-[var(--ice-dim)] leading-relaxed font-sans">
                The guidance on this page is educational in nature and intended to complement — not replace — instruction from qualified skating professionals. For children, beginner adults, and any skater learning new disciplines, we recommend supervised lessons with a certified coach.
              </p>
            </div>
          </ScrollReveal>

          {/* Safety categories */}
          <div className="flex flex-col gap-20">
            {safetyCategories.map((cat, ci) => (
              <ScrollReveal key={cat.title} delay={ci * 50}>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-16">
                  {/* Category label */}
                  <div className="lg:col-span-1">
                    <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                      0{ci + 1}
                    </p>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)] text-balance leading-tight">
                      {cat.title}
                    </h2>
                  </div>

                  {/* Items */}
                  <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cat.items.map((item) => (
                      <div
                        key={item.heading}
                        className="p-6 border border-[var(--graphite)] bg-[var(--navy-mid)] hover:border-[var(--silver)] transition-colors duration-300"
                      >
                        <h3 className="font-display text-lg font-bold text-[var(--ice)] mb-3">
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
        </div>
      </section>
    </>
  )
}
