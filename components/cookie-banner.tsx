'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cs-cookie-consent')
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cs-cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cs-cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ease-out',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      )}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="glass border-t border-[rgba(184,212,240,0.12)] px-6 py-5 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1 max-w-2xl">
            <p className="text-[var(--ice)] font-sans text-sm leading-relaxed">
              This website uses cookies to enhance your browsing experience and analyse site performance.
              By continuing to use this site, you agree to our{' '}
              <Link
                href="/cookie-policy"
                className="text-[var(--soft-blue)] underline underline-offset-2 hover:text-[var(--ice)] transition-colors"
              >
                Cookie Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy-policy"
                className="text-[var(--soft-blue)] underline underline-offset-2 hover:text-[var(--ice)] transition-colors"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={decline}
              className="text-[var(--silver)] text-sm font-sans px-5 py-2 border border-[var(--graphite)] hover:border-[var(--silver)] hover:text-[var(--ice)] transition-all duration-200"
            >
              Decline
            </button>
            <button
              onClick={accept}
              className="bg-[var(--soft-blue)] text-[var(--navy)] text-sm font-sans font-semibold px-5 py-2 hover:bg-[var(--ice)] transition-all duration-200"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
