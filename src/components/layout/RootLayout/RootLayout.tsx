import { Outlet } from 'react-router-dom'
import { ScrollToTop } from '@/components/layout/ScrollToTop/ScrollToTop'
import { usePageTitle } from '@/hooks/usePageTitle'

export function RootLayout() {
  usePageTitle()

  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  )
}
