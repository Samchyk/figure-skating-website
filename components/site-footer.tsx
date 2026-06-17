import Link from 'next/link'

const footerSections = [
  {
    title: 'Discover',
    links: [
      { href: '/what-is-skating', label: 'What Is Figure Skating' },
      { href: '/types', label: 'Types of Skating' },
      { href: '/techniques', label: 'Techniques & Training' },
      { href: '/history', label: 'History in Canada' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/safety', label: 'Safety & Preparation' },
      { href: '/equipment', label: 'Equipment Guide' },
      { href: '/beginners', label: 'Beginner Guide' },
      { href: '/ice-conditions', label: 'Ice Conditions' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { href: '/facts', label: 'Interesting Facts' },
      { href: '/blog', label: 'Blog' },
      { href: '/about', label: 'About' },
      { href: '/about#contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/cookie-policy', label: 'Cookie Policy' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-[var(--navy-mid)] border-t border-[var(--graphite)] mt-auto">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--soft-blue)] to-transparent opacity-30" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        {/* Brand */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 justify-between">
          <div className="lg:max-w-xs">
            <Link href="/" className="inline-flex flex-col leading-none mb-6 group">
              <span className="font-display text-[10px] tracking-[0.4em] uppercase text-[var(--soft-blue)] font-light">
                Canada
              </span>
              <span className="font-display text-[28px] font-bold tracking-tight text-[var(--ice)] group-hover:text-[var(--soft-blue)] transition-colors duration-300">
                Skating
              </span>
            </Link>
            <p className="text-[var(--silver)] text-sm leading-relaxed max-w-[280px]">
              An educational journey through the world of ice skating in Canada — its history, culture, techniques, and enduring spirit.
            </p>
            <div className="mt-6">
              <a
                href="mailto:info@canadaskating.com"
                className="text-[var(--soft-blue)] text-sm hover:text-[var(--ice)] transition-colors duration-200 font-sans"
              >
                info@canadaskating.com
              </a>
            </div>
          </div>

          {/* Nav grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-[var(--ice)] text-[11px] font-sans font-semibold tracking-[0.3em] uppercase mb-4">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[var(--silver)] text-sm hover:text-[var(--soft-blue)] transition-colors duration-200 font-sans"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-[var(--graphite)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--silver)] text-xs font-sans tracking-wide">
            &copy; Canada Skating. All rights reserved. Educational use only.
          </p>
          <p className="text-[var(--silver)] text-xs font-sans tracking-widest uppercase">
            The Art of Ice
          </p>
        </div>
      </div>
    </footer>
  )
}
