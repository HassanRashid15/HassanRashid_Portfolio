'use client'

import { lazy, Suspense } from 'react'
import { useVisitorTracking } from '@/hooks/useVisitorTracking'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/toaster'
import { TooltipProvider } from '@/components/ui/tooltip'
import { HomeContent } from '@/components/HomeContent'

const queryClient = new QueryClient()

const SplashCursorLazy = lazy(() =>
  import('@/components/SplashCursorLazy').then((m) => ({ default: m.SplashCursorLazy })),
)

export default function Home() {
  useVisitorTracking()
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <HomeContent />
        <Suspense fallback={null}>
          <SplashCursorLazy />
        </Suspense>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  )
}
