import dynamic from 'next/dynamic'
import Hero from '@/components/sections/hero'
import LazySection from '@/components/lazy-section'

// Lazy load below-the-fold sections for better performance
const Membership = dynamic(() => import('@/components/sections/membership'))
const Chronicle = dynamic(() => import('@/components/sections/chronicle'))
const ElixirVault = dynamic(() => import('@/components/sections/elixir-vault'))
const Transformations = dynamic(() => import('@/components/sections/transformations'))
const ConvergencePoint = dynamic(() => import('@/components/sections/convergence-point'))
const Footer = dynamic(() => import('@/components/footer'))

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <LazySection>
        <Membership />
      </LazySection>
      <LazySection>
        <Chronicle />
      </LazySection>
      <LazySection>
        <ElixirVault />
      </LazySection>
      <LazySection>
        <Transformations />
      </LazySection>
      <LazySection>
        <ConvergencePoint />
      </LazySection>
      <LazySection threshold={0}>
        <Footer />
      </LazySection>
    </main>
  )
}
