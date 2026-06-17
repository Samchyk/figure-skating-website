'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/what-is-skating', label: 'What Is Skating' },
  { href: '/types', label: 'Types' },
  { href: '/techniques', label: 'Techniques' },
  { href: '/history', label: 'History' },
  { href: '/safety', label: 'Safety' },
  { href: '/equipment', label: 'Equipment' },
  { href: '/facts', label: 'Facts' },
  { href: '/beginners', label: 'Beginners' },
  { href: '/ice-conditions', label: 'Ice & Rinks' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass py-3 border-b border-[rgba(184,212,240,0.08)]'
            : 'py-5 bg-transparent'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Wordmark */}
          <Link href="/" className="group flex flex-col leading-none select-none">
            <span
              className="font-display text-[11px] tracking-[0.35em] uppercase text-[var(--soft-blue)] font-light"
            >
              Canada
            </span>
            <span
              className="font-display text-[22px] md:text-[26px] font-bold tracking-tight text-[var(--ice)] group-hover:text-[var(--soft-blue)] transition-colors duration-300"
            >
              Skating
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[13px] tracking-wide font-sans transition-colors duration-200 relative group',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'text-[var(--soft-blue)]'
                    : 'text-[var(--ice-dim)] hover:text-[var(--ice)]'
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-[var(--soft-blue)] transition-all duration-300',
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="xl:hidden flex flex-col gap-[5px] p-2 group"
          >
            <span
              className={cn(
                'block h-[1.5px] bg-[var(--ice)] transition-all duration-300 origin-center',
                menuOpen ? 'w-6 rotate-45 translate-y-[6.5px]' : 'w-6'
              )}
            />
            <span
              className={cn(
                'block h-[1.5px] bg-[var(--ice)] transition-all duration-300',
                menuOpen ? 'w-0 opacity-0' : 'w-4'
              )}
            />
            <span
              className={cn(
                'block h-[1.5px] bg-[var(--ice)] transition-all duration-300 origin-center',
                menuOpen ? 'w-6 -rotate-45 -translate-y-[6.5px]' : 'w-6'
              )}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col transition-all duration-500 xl:hidden',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        style={{ background: 'rgba(7,16,31,0.97)', backdropFilter: 'blur(20px)' }}
        aria-hidden={!menuOpen}
      >
        <div className="pt-28 px-8 flex flex-col gap-1 overflow-y-auto">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-display text-[28px] md:text-[36px] font-bold border-b border-[var(--graphite)] py-4 transition-all duration-200',
                pathname === link.href || pathname.startsWith(link.href + '/')
                  ? 'text-[var(--soft-blue)]'
                  : 'text-[var(--ice-dim)] hover:text-[var(--ice)] hover:pl-3'
              )}
              style={{
                transitionDelay: menuOpen ? `${i * 40}ms` : '0ms',
                transform: menuOpen ? 'translateX(0)' : 'translateX(-20px)',
                opacity: menuOpen ? 1 : 0,
                transition: `color 0.2s, padding 0.2s, transform 0.4s ${i * 40}ms, opacity 0.4s ${i * 40}ms`,
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-auto px-8 pb-10">
          <p className="text-[var(--silver)] text-sm tracking-widest uppercase font-sans">
            The Art of Ice
          </p>
        </div>
      </div>
    </>
  )
}
