import { ROUTES } from '@/lib/constants'

export function productPath(id: number | string) {
  return `/product/${id}`
}

export function shopPath(params?: {
  category?: string
  q?: string
  sort?: string
  page?: number
}) {
  const searchParams = new URLSearchParams()

  if (params?.category) searchParams.set('category', params.category)
  if (params?.q) searchParams.set('q', params.q)
  if (params?.sort) searchParams.set('sort', params.sort)
  if (params?.page) searchParams.set('page', String(params.page))

  const query = searchParams.toString()
  return query ? `${ROUTES.SHOP}?${query}` : ROUTES.SHOP
}

export const PAGE_TITLES: Record<string, string> = {
  [ROUTES.HOME]: 'Home',
  [ROUTES.SHOP]: 'Shop',
  [ROUTES.CART]: 'Cart',
  [ROUTES.WISHLIST]: 'Wishlist',
  [ROUTES.CHECKOUT]: 'Checkout',
  [ROUTES.CHECKOUT_SUCCESS]: 'Order Confirmed',
  [ROUTES.DASHBOARD]: 'Dashboard',
  [ROUTES.ABOUT]: 'About',
  [ROUTES.CONTACT]: 'Contact',
  [ROUTES.DESIGN_SYSTEM]: 'Design System',
}

export function getPageTitle(pathname: string) {
  if (pathname.startsWith('/product/')) return 'Product'
  if (pathname.startsWith('/dashboard/orders')) return 'Orders'
  if (pathname.startsWith('/dashboard/profile')) return 'Profile'

  return PAGE_TITLES[pathname] ?? 'Page Not Found'
}
