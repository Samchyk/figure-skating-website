import Link from 'next/link'
import { ScrollReveal } from '@/components/scroll-reveal'
import { blogPosts } from '@/lib/blog-data'

export function HomeBlogPreview() {
  const featured = blogPosts.slice(0, 3)

  return (
    <section className="py-24 md:py-36 bg-[var(--navy-mid)]">
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.1)] to-transparent" aria-hidden="true" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ScrollReveal>
            <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-3">
              From the Blog
            </p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold text-[var(--ice)] leading-[1.1] text-balance max-w-lg">
              Stories from the ice
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[var(--soft-blue)] text-sm font-sans tracking-wide group hover:text-[var(--ice)] transition-colors duration-200 shrink-0"
            >
              View all articles
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 80}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block bg-[var(--navy-light)] hover-lift overflow-hidden"
              >
                <div className="aspect-video bg-[var(--graphite)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(184,212,240,0.05)] to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[5rem] font-bold text-[rgba(184,212,240,0.06)] select-none leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.35em] uppercase font-sans font-medium mb-2">
                    {post.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[var(--ice)] leading-tight group-hover:text-[var(--soft-blue)] transition-colors duration-200 text-balance">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[var(--silver)] text-sm leading-relaxed font-sans line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-5 text-[var(--soft-blue)] text-xs tracking-widest uppercase font-sans group-hover:gap-3 transition-all duration-200">
                    Read article <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
