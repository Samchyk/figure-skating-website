import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Canada Skating — how we collect, use, and protect your personal data.',
}

const sections = [
  {
    title: '1. Who We Are',
    content: `Canada Skating ("we", "us", or "our") operates the website at canadaskating.com. This privacy policy applies to all visitors and users of our website.

We are an educational resource focused on ice skating in Canada. We do not sell products, operate subscriptions, or process payments.`,
  },
  {
    title: '2. Information We Collect',
    content: `We collect limited information in the following circumstances:

Contact form submissions: When you submit our contact form, we collect your name, email address, and the content of your message. This information is used solely to respond to your enquiry.

Analytics data: We may use privacy-respecting analytics tools to understand aggregate usage patterns on our website (pages visited, session duration, general geographic region). This data is anonymised and does not identify individual users.

Cookies: We use functional cookies necessary for the operation of the site, and optional analytics cookies if you consent to them via our cookie banner. See our Cookie Policy for full details.`,
  },
  {
    title: '3. How We Use Your Information',
    content: `We use the information we collect for the following purposes:

- To respond to contact form enquiries submitted by you
- To understand how visitors use our website and improve our content
- To maintain the technical operation of the website

We do not use your information for marketing purposes, do not sell your data to third parties, and do not share it with any organisation except where required by applicable law.`,
  },
  {
    title: '4. Cookies',
    content: `Our website uses cookies. A cookie is a small text file placed on your device. We use:

Strictly necessary cookies: Required for the website to function correctly. These cannot be disabled without affecting site functionality.

Analytics cookies: Used to collect aggregate data about how visitors use our site. These are only placed if you have consented via our cookie banner.

You may withdraw your consent to analytics cookies at any time by clearing your browser cookies. See our Cookie Policy for detailed information.`,
  },
  {
    title: '5. Data Retention',
    content: `Contact form messages are retained for up to 12 months from the date of receipt, after which they are permanently deleted. Anonymised analytics data may be retained indefinitely in aggregate form as it does not constitute personal data.`,
  },
  {
    title: '6. Your Rights',
    content: `Depending on your jurisdiction, you may have rights with respect to your personal data, including:

- The right to access the personal data we hold about you
- The right to correct inaccurate personal data
- The right to request deletion of your personal data
- The right to withdraw consent to processing

To exercise any of these rights, contact us at info@canadaskating.com. We will respond within 30 days.`,
  },
  {
    title: '7. Third-Party Services',
    content: `We may use third-party services for analytics and website hosting. These services have their own privacy policies that govern their use of data. We select services that meet reasonable privacy standards and, where applicable, operate under data processing agreements.`,
  },
  {
    title: '8. Children',
    content: `Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected personal information from a child, please contact us and we will delete it promptly.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `We may update this privacy policy from time to time. The date at the top of this page indicates when it was last revised. Continued use of the website after any changes constitutes your acceptance of the revised policy.`,
  },
  {
    title: '10. Contact',
    content: `If you have questions or concerns about this privacy policy or the handling of your personal data, please contact us at info@canadaskating.com.`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        tag="Legal"
        title="Privacy Policy"
        subtitle="This policy explains how Canada Skating collects, uses, and protects your personal information."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl flex flex-col gap-12">
            {sections.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 30}>
                <div>
                  <h2 className="font-display text-xl md:text-2xl font-bold text-[var(--ice)] mb-4">
                    {section.title}
                  </h2>
                  <div className="flex flex-col gap-3">
                    {section.content.trim().split('\n\n').map((para, pi) => (
                      <p key={pi} className="text-[var(--ice-dim)] text-sm md:text-base font-sans leading-relaxed">
                        {para.trim()}
                      </p>
                    ))}
                  </div>
                </div>
                {i < sections.length - 1 && (
                  <div className="mt-8 h-px bg-[var(--graphite)]" aria-hidden="true" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
