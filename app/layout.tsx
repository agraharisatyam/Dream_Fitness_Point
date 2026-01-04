import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import SmoothScroll from '@/components/smooth-scroll'
import { ErrorBoundary } from '@/components/error-boundary'
import ClientLayout from '@/components/client-layout'

export const metadata: Metadata = {
  title: 'Dream Fitness Point | Transform Your Body, Elevate Your Mind',
  description: 'Experience the ultimate fitness journey with state-of-the-art facilities, personalized training, and cutting-edge wellness programs. Join Dream Fitness Point today.',
  keywords: 'gym, fitness, workout, personal training, wellness, health, transformation',
  openGraph: {
    title: 'Dream Fitness Point | Transform Your Body, Elevate Your Mind',
    description: 'Experience the ultimate fitness journey with state-of-the-art facilities and personalized training.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ErrorBoundary>
          <ThemeProvider>
            <SmoothScroll>
              <ClientLayout>
                {children}
              </ClientLayout>
            </SmoothScroll>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}