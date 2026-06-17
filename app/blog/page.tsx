import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { ScrollReveal } from '@/components/scroll-reveal'
import { blogPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Blog — Skating Stories & Knowledge',
  description:
    'In-depth articles on figure skating technique, history, ice science, equipment, and the culture of skating in Canada.',
}

const categoryColors: Record<string, string> = {
  'Ice & Environment': 'text-[#88d0e8]',
  History: 'text-[#c0b8f0]',
  Techniques: 'text-[#88e8c0]',
  'Culture & History': 'text-[#e8c888]',
  'Beginner Guide': 'text-[#e8a888]',
  Equipment: 'text-[#b8d4f0]',
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <PageHero
        tag="Blog"
        title="Stories from the Ice"
        subtitle="Long-form writing on the science, history, technique, and culture of skating in Canada and around the world."
      />

      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Featured post */}
          <ScrollReveal className="mb-16">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block border border-[var(--graphite)] bg-[var(--navy-mid)] hover:border-[rgba(184,212,240,0.25)] transition-colors duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col gap-5 justify-between min-h-[300px]">
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <span className="text-[10px] tracking-[0.4em] uppercase font-sans font-medium text-[var(--soft-blue)]">
                        Featured
                      </span>
                      <span
                        className={`text-[10px] tracking-[0.3em] uppercase font-sans font-medium ${
                          categoryColors[featured.category] ?? 'text-[var(--silver)]'
                        }`}
                      >
                        {featured.category}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--ice)] leading-tight text-balance group-hover:text-[var(--soft-blue)] transition-colors duration-300">
                      {featured.title}
                    </h2>
                    <p className="mt-4 text-[var(--ice-dim)] leading-relaxed font-sans text-sm md:text-base line-clamp-3">
                      {featured.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[var(--soft-blue)] text-xs tracking-widest uppercase font-sans group-hover:gap-3 transition-all duration-200">
                    Read Article
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>

                {/* Decorative side */}
                <div className="relative border-t lg:border-t-0 lg:border-l border-[var(--graphite)] flex items-center justify-center p-12 min-h-[200px] overflow-hidden bg-[var(--navy)]">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-px h-1/2 bg-[rgba(184,212,240,0.06)]" />
                    <div className="absolute top-0 left-1/2 w-px h-full bg-[rgba(184,212,240,0.04)]" />
                    <div className="absolute top-1/2 left-0 w-full h-px bg-[rgba(184,212,240,0.04)]" />
                    <div className="absolute bottom-1/4 right-1/4 w-px h-1/2 bg-[rgba(184,212,240,0.06)]" />
                  </div>
                  <p
                    className="font-display font-bold text-center text-balance"
                    style={{
                      fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                      color: 'rgba(184,212,240,0.07)',
                      lineHeight: 1.1,
                    }}
                    aria-hidden="true"
                  >
                    {featured.title}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Post grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 50}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col border border-[var(--graphite)] bg-[var(--navy-mid)] hover:border-[rgba(184,212,240,0.22)] transition-colors duration-300 h-full"
                >
                  {/* Top accent */}
                  <div className="h-px bg-gradient-to-r from-[var(--soft-blue)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                  <div className="flex flex-col gap-4 p-7 flex-1">
                    <span
                      className={`text-[10px] tracking-[0.35em] uppercase font-sans font-medium ${
                        categoryColors[post.category] ?? 'text-[var(--silver)]'
                      }`}
                    >
                      {post.category}
                    </span>
                    <h2 className="font-display text-lg md:text-xl font-bold text-[var(--ice)] leading-tight text-balance group-hover:text-[var(--soft-blue)] transition-colors duration-300">
                      {post.title}
                    </h2>
                    <p className="text-[var(--ice-dim)] text-sm leading-relaxed font-sans line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="px-7 pb-7">
                    <span className="inline-flex items-center gap-2 text-[var(--soft-blue)] text-[11px] tracking-widest uppercase font-sans group-hover:gap-3 transition-all duration-200">
                      Read
                      <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
