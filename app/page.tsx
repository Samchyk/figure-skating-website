import { HomeHero } from '@/components/home/hero'
import { HomeIntro } from '@/components/home/intro'
import { HomeFeatures } from '@/components/home/features'
import { HomeQuote } from '@/components/home/quote'
import { HomeBlogPreview } from '@/components/home/blog-preview'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeFeatures />
      <HomeQuote />
      <HomeBlogPreview />
    </>
  )
}
