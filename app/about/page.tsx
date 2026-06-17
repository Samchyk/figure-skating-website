'use client'

import { useState } from 'react'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [fields, setFields] = useState({ name: '', email: '', message: '' })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    // Simulate submission
    setTimeout(() => setStatus('sent'), 1200)
  }

  if (status === 'sent') {
    return (
      <div className="border border-[rgba(184,212,240,0.2)] p-10 text-center">
        <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
          Message Received
        </p>
        <p className="font-display text-2xl font-bold text-[var(--ice)] mb-3">
          Thank you for getting in touch.
        </p>
        <p className="text-[var(--ice-dim)] text-sm font-sans">
          We read every message and will respond within a few business days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-[var(--silver)] text-[11px] tracking-[0.3em] uppercase font-sans font-medium">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={fields.name}
            onChange={handleChange}
            placeholder="Jane Smith"
            className="bg-[var(--navy-mid)] border border-[var(--graphite)] text-[var(--ice)] font-sans text-sm px-4 py-3 focus:outline-none focus:border-[var(--soft-blue)] placeholder:text-[var(--graphite)] transition-colors duration-200"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-[var(--silver)] text-[11px] tracking-[0.3em] uppercase font-sans font-medium">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={fields.email}
            onChange={handleChange}
            placeholder="jane@example.com"
            className="bg-[var(--navy-mid)] border border-[var(--graphite)] text-[var(--ice)] font-sans text-sm px-4 py-3 focus:outline-none focus:border-[var(--soft-blue)] placeholder:text-[var(--graphite)] transition-colors duration-200"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[var(--silver)] text-[11px] tracking-[0.3em] uppercase font-sans font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={fields.message}
          onChange={handleChange}
          placeholder="Tell us what you have in mind..."
          className="bg-[var(--navy-mid)] border border-[var(--graphite)] text-[var(--ice)] font-sans text-sm px-4 py-3 focus:outline-none focus:border-[var(--soft-blue)] placeholder:text-[var(--graphite)] transition-colors duration-200 resize-none"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-3 bg-[var(--soft-blue)] text-[var(--navy)] font-sans font-semibold text-sm px-8 py-3.5 hover:bg-[var(--ice)] transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
          {status !== 'sending' && <span aria-hidden="true">&rarr;</span>}
        </button>
      </div>

      <p className="text-[var(--silver)] text-xs font-sans">
        By submitting this form you agree to our{' '}
        <a href="/privacy-policy" className="underline hover:text-[var(--soft-blue)] transition-colors">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About"
        title="About Canada Skating"
        subtitle="An independent educational project dedicated to sharing the history, culture, and knowledge of ice skating in Canada."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
            {/* Mission */}
            <ScrollReveal>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
                    Our Mission
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--ice)] text-balance leading-tight">
                    Knowledge on ice, freely shared
                  </h2>
                </div>
                <p className="text-[var(--ice-dim)] leading-relaxed font-sans">
                  Canada Skating began as a personal project to gather and share information about one of Canada&apos;s most important cultural practices. Ice skating is woven into the fabric of this country — from frozen lakes in January to world-class arenas, from recreational families to Olympic competitors.
                </p>
                <p className="text-[var(--ice-dim)] leading-relaxed font-sans">
                  This site is not affiliated with Skate Canada or any governing body. It is an independent educational resource drawing on published history, sports science, and the accumulated knowledge of the skating community.
                </p>
                <p className="text-[var(--ice-dim)] leading-relaxed font-sans">
                  All content is written with care for accuracy and clarity. We believe the beauty and complexity of skating deserves thorough, well-crafted explanation — not listicles and quick tips, but genuine depth.
                </p>
              </div>
            </ScrollReveal>

            {/* Values */}
            <ScrollReveal delay={80}>
              <div className="flex flex-col gap-5">
                <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-2">
                  What We Stand For
                </p>
                {[
                  {
                    title: 'Educational Integrity',
                    body: 'Every claim on this site is grounded in established knowledge. We do not sensationalise or speculate beyond what the evidence supports.',
                  },
                  {
                    title: 'Accessibility',
                    body: 'Skating knowledge should be available to everyone — beginner or expert, urban or rural, young or adult. We write for all of them.',
                  },
                  {
                    title: 'Depth Over Brevity',
                    body: 'We believe in writing that respects the reader&apos;s intelligence and provides genuine understanding, not surface-level summaries.',
                  },
                  {
                    title: 'Canadian Perspective',
                    body: "Our focus is Canada — because this country's relationship with ice is unique, deep, and worth documenting with the care it deserves.",
                  },
                ].map((value, i) => (
                  <div
                    key={value.title}
                    className="flex gap-5 p-5 border border-[var(--graphite)] hover:border-[rgba(184,212,240,0.2)] transition-colors duration-300"
                  >
                    <span
                      className="font-display font-bold text-[var(--soft-blue)] text-lg w-6 shrink-0 pt-0.5"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--ice)] mb-1">
                        {value.title}
                      </h3>
                      <p className="text-[var(--silver)] text-sm font-sans leading-relaxed">
                        {value.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Contact section */}
          <div
            id="contact"
            className="scroll-mt-28 border-t border-[var(--graphite)] pt-20"
          >
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                <div className="lg:col-span-2">
                  <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
                    Get in Touch
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--ice)] text-balance leading-tight mb-5">
                    We&apos;d like to hear from you
                  </h2>
                  <p className="text-[var(--ice-dim)] text-sm font-sans leading-relaxed mb-6">
                    Whether you have a question about skating, a suggestion for the site, feedback on an article, or simply want to share your experience on ice — we welcome your message.
                  </p>
                  <div className="flex flex-col gap-3">
                    <div>
                      <p className="text-[var(--silver)] text-[10px] tracking-[0.3em] uppercase font-sans font-medium mb-1">
                        Email
                      </p>
                      <a
                        href="mailto:info@canadaskating.com"
                        className="text-[var(--soft-blue)] text-sm font-sans hover:text-[var(--ice)] transition-colors duration-200"
                      >
                        info@canadaskating.com
                      </a>
                    </div>
                    <div>
                      <p className="text-[var(--silver)] text-[10px] tracking-[0.3em] uppercase font-sans font-medium mb-1">
                        Response Time
                      </p>
                      <p className="text-[var(--ice-dim)] text-sm font-sans">
                        Within 2–3 business days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <ContactForm />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
