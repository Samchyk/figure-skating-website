import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/lib/blog-data'
import { ScrollReveal } from '@/components/scroll-reveal'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

// Minimal markdown-to-HTML renderer (headings, paragraphs, bold)
function renderContent(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let key = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={key++} className="font-display text-2xl md:text-3xl font-bold text-[var(--ice)] mt-12 mb-4 leading-tight">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={key++} className="font-display text-xl md:text-2xl font-bold text-[var(--ice)] mt-8 mb-3 leading-tight">
          {line.slice(4)}
        </h3>
      )
    } else if (line.startsWith('**') && line.endsWith('**')) {
      // Bold paragraph
      const text = line.slice(2, -2)
      elements.push(
        <p key={key++} className="text-[var(--ice)] font-semibold font-sans leading-relaxed text-base md:text-lg mb-4">
          {text}
        </p>
      )
    } else if (line.startsWith('**')) {
      // Inline bold — treat as paragraph with bold lead
      elements.push(
        <p key={key++} className="text-[var(--ice-dim)] font-sans leading-relaxed text-base md:text-[17px] mb-4">
          <strong className="text-[var(--ice)] font-semibold">{line.slice(2, line.indexOf('**', 2))}</strong>
          {line.slice(line.indexOf('**', 2) + 2)}
        </p>
      )
    } else if (line.trim() !== '') {
      elements.push(
        <p key={key++} className="text-[var(--ice-dim)] font-sans leading-relaxed text-base md:text-[17px] mb-5">
          {line}
        </p>
      )
    }
  }

  return elements
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const prev = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const next = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  return (
    <>
      {/* Article hero */}
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-[rgba(184,212,240,0.04)] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(184,212,240,0.12)] to-transparent" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[var(--silver)] text-[11px] tracking-widest uppercase font-sans hover:text-[var(--soft-blue)] transition-colors duration-200 mb-8"
          >
            <span aria-hidden="true">&larr;</span>
            All Articles
          </Link>

          <div className="max-w-3xl section-reveal" style={{ animationFillMode: 'both' }}>
            <p className="text-[var(--soft-blue)] text-[11px] tracking-[0.4em] uppercase font-sans font-medium mb-4">
              {post.category}
            </p>
            <h1 className="font-display font-bold text-[var(--ice)] leading-[1.05] text-balance"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
            >
              {post.title}
            </h1>
            <p className="mt-6 text-[var(--ice-dim)] text-lg leading-relaxed font-sans font-light max-w-2xl">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="pb-24 md:pb-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16">
            {/* Main content */}
            <ScrollReveal>
              <article>
                {renderContent(post.content)}
              </article>
            </ScrollReveal>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 flex flex-col gap-8">
                {/* Post info */}
                <div className="border border-[var(--graphite)] p-6 bg-[var(--navy-mid)]">
                  <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-4">
                    This Article
                  </p>
                  <p className="text-[var(--ice)] font-display text-lg font-bold leading-tight mb-3">
                    {post.title}
                  </p>
                  <p className="text-[var(--silver)] text-[10px] tracking-[0.3em] uppercase font-sans">
                    {post.category}
                  </p>
                </div>

                {/* Related navigation */}
                <div className="border border-[var(--graphite)] p-6 bg-[var(--navy-mid)]">
                  <p className="text-[var(--soft-blue)] text-[10px] tracking-[0.4em] uppercase font-sans font-medium mb-5">
                    More Articles
                  </p>
                  <div className="flex flex-col gap-3">
                    {blogPosts
                      .filter((p) => p.slug !== slug)
                      .slice(0, 4)
                      .map((p) => (
                        <Link
                          key={p.slug}
                          href={`/blog/${p.slug}`}
                          className="text-[var(--silver)] text-sm font-sans hover:text-[var(--soft-blue)] transition-colors duration-200 leading-snug"
                        >
                          {p.title}
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Prev/Next navigation */}
          <div className="mt-20 pt-10 border-t border-[var(--graphite)] grid grid-cols-1 md:grid-cols-2 gap-6">
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col gap-2 p-6 border border-[var(--graphite)] hover:border-[rgba(184,212,240,0.22)] transition-colors duration-300"
              >
                <span className="text-[10px] tracking-widest uppercase font-sans text-[var(--silver)]">
                  &larr; Previous
                </span>
                <span className="font-display text-lg font-bold text-[var(--ice)] group-hover:text-[var(--soft-blue)] transition-colors duration-300 text-balance">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col gap-2 p-6 border border-[var(--graphite)] hover:border-[rgba(184,212,240,0.22)] transition-colors duration-300 text-right"
              >
                <span className="text-[10px] tracking-widest uppercase font-sans text-[var(--silver)]">
                  Next &rarr;
                </span>
                <span className="font-display text-lg font-bold text-[var(--ice)] group-hover:text-[var(--soft-blue)] transition-colors duration-300 text-balance">
                  {next.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </>
  )
}
