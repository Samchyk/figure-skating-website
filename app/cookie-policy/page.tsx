import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy for Canada Skating — a full explanation of the cookies we use and how to manage them.',
}

const cookieCategories = [
  {
    category: 'Strictly Necessary Cookies',
    required: true,
    description:
      'These cookies are essential for the website to function and cannot be disabled in our systems. They are usually only set in response to actions you take, such as setting your cookie preferences.',
    cookies: [
      {
        name: 'cookie_consent',
        purpose: 'Stores your cookie consent preferences so we do not ask again on every visit.',
        duration: '12 months',
        type: 'First-party',
      },
    ],
  },
  {
    category: 'Analytics Cookies',
    required: false,
    description:
      'These cookies allow us to measure and understand how visitors interact with our website. The data collected is aggregated and anonymous — it does not identify you personally.',
    cookies: [
      {
        name: '_ga, _ga_*',
        purpose: 'Google Analytics — measures sessions, page views, and engagement. No personally identifying information is collected.',
        duration: '2 years',
        type: 'Third-party (Google)',
      },
    ],
  },
]

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        tag="Legal"
        title="Cookie Policy"
        subtitle="This policy explains exactly which cookies we use, why, and how you can control them."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-4xl flex flex-col gap-16">
            {/* Intro */}
            <ScrollReveal>
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-2xl font-bold text-[var(--ice)]">
                  What Are Cookies?
                </h2>
                <p className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                  Cookies are small text files that websites place on your device when you visit them. They serve a variety of functions — from keeping you logged in to helping website operators understand how their site is being used.
                </p>
                <p className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                  Canada Skating uses a minimal set of cookies. We do not use advertising cookies, tracking pixels, or any technology designed to build profiles of individual users across websites.
                </p>
              </div>
            </ScrollReveal>

            {/* Cookie categories */}
            <div className="flex flex-col gap-12">
              {cookieCategories.map((cat, ci) => (
                <ScrollReveal key={cat.category} delay={ci * 60}>
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <h2 className="font-display text-xl md:text-2xl font-bold text-[var(--ice)]">
                        {cat.category}
                      </h2>
                      <span
                        className={`text-[10px] tracking-[0.3em] uppercase font-sans font-medium px-3 py-1 border ${
                          cat.required
                            ? 'text-[var(--silver)] border-[var(--graphite)]'
                            : 'text-[var(--soft-blue)] border-[rgba(184,212,240,0.2)]'
                        }`}
                      >
                        {cat.required ? 'Required' : 'Optional'}
                      </span>
                    </div>
                    <p className="text-[var(--ice-dim)] text-sm font-sans leading-relaxed mb-6">
                      {cat.description}
                    </p>

                    {/* Cookie table */}
                    <div className="border border-[var(--graphite)] overflow-hidden">
                      <div className="grid grid-cols-4 bg-[var(--navy-mid)] border-b border-[var(--graphite)] px-5 py-3">
                        {['Cookie Name', 'Purpose', 'Duration', 'Type'].map((h) => (
                          <p key={h} className="text-[10px] tracking-[0.3em] uppercase font-sans font-semibold text-[var(--silver)]">
                            {h}
                          </p>
                        ))}
                      </div>
                      {cat.cookies.map((cookie) => (
                        <div
                          key={cookie.name}
                          className="grid grid-cols-4 px-5 py-4 gap-2 hover:bg-[var(--navy-mid)] transition-colors duration-200"
                        >
                          <p className="font-mono text-sm text-[var(--ice)] break-all">{cookie.name}</p>
                          <p className="text-[var(--silver)] text-sm font-sans leading-snug col-span-1">{cookie.purpose}</p>
                          <p className="text-[var(--ice-dim)] text-sm font-sans">{cookie.duration}</p>
                          <p className="text-[var(--ice-dim)] text-sm font-sans">{cookie.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* How to manage */}
            <ScrollReveal>
              <div className="flex flex-col gap-5 border-t border-[var(--graphite)] pt-12">
                <h2 className="font-display text-2xl font-bold text-[var(--ice)]">
                  Managing Your Cookie Preferences
                </h2>
                <p className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                  When you first visit Canada Skating, a cookie banner is displayed that allows you to accept or decline optional analytics cookies. You can change your preferences at any time by clearing your browser cookies and revisiting the site.
                </p>
                <p className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                  You can also manage cookies directly through your browser settings. Most browsers allow you to view, block, and delete cookies. Refer to your browser&apos;s help documentation for specific instructions.
                </p>
                <p className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                  Please note: blocking strictly necessary cookies will affect the functionality of the website.
                </p>
                <div className="mt-2">
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-2 text-[var(--soft-blue)] text-sm font-sans hover:text-[var(--ice)] transition-colors duration-200 group"
                  >
                    View our full Privacy Policy
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact */}
            <ScrollReveal>
              <div className="p-8 border border-[var(--graphite)] bg-[var(--navy-mid)]">
                <h2 className="font-display text-xl font-bold text-[var(--ice)] mb-3">
                  Questions?
                </h2>
                <p className="text-[var(--ice-dim)] text-sm font-sans leading-relaxed mb-4">
                  If you have questions about our use of cookies or this policy, please contact us.
                </p>
                <a
                  href="mailto:info@canadaskating.com"
                  className="text-[var(--soft-blue)] text-sm font-sans hover:text-[var(--ice)] transition-colors duration-200"
                >
                  info@canadaskating.com
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
