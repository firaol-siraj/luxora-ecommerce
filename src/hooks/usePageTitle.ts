import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { APP_NAME } from '@/lib/constants'
import { getPageTitle } from '@/lib/routes'

export function usePageTitle(customTitle?: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageTitle = customTitle ?? getPageTitle(pathname)
    document.title = `${pageTitle} | ${APP_NAME}`
  }, [pathname, customTitle])
}
