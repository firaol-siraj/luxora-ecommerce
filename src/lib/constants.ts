export const APP_NAME = 'LUXORA'
export const APP_TAGLINE = 'Premium Shopping. Exceptional Experience.'

export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT: '/product/:id',
  CART: '/cart',
  WISHLIST: '/wishlist',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: '/checkout/success',
  DASHBOARD: '/dashboard',
  DASHBOARD_ORDERS: '/dashboard/orders',
  DASHBOARD_PROFILE: '/dashboard/profile',
  ABOUT: '/about',
  CONTACT: '/contact',
  DESIGN_SYSTEM: '/design-system',
} as const

export const STORAGE_KEYS = {
  THEME: 'luxora-theme',
  CART: 'luxora-cart',
  WISHLIST: 'luxora-wishlist',
  ORDERS: 'luxora-orders',
} as const
