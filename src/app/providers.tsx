import { QueryClientProvider } from '@tanstack/react-query'
import { useEffect, type ReactNode } from 'react'
import { ToastContainer } from '@/components/ui/Toast/Toast'
import { queryClient } from '@/config/queryClient'
import { useThemeStore } from '@/stores/themeStore'

interface ProvidersProps {
  children: ReactNode
}

function ThemeInitializer() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
    const isDark =
      theme === 'dark' || (theme === 'system' && prefersDark.matches)

    root.classList.toggle('dark', isDark)

    const handleChange = (event: MediaQueryListEvent) => {
      if (theme === 'system') {
        root.classList.toggle('dark', event.matches)
      }
    }

    prefersDark.addEventListener('change', handleChange)
    return () => prefersDark.removeEventListener('change', handleChange)
  }, [theme])

  return null
}

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeInitializer />
      {children}
      <ToastContainer />
    </QueryClientProvider>
  )
}
