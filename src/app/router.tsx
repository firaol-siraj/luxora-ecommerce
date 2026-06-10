import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { CheckoutLayout } from '@/components/layout/CheckoutLayout/CheckoutLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout/DashboardLayout'
import { MainLayout } from '@/components/layout/MainLayout/MainLayout'
import { RootLayout } from '@/components/layout/RootLayout/RootLayout'
import { CartGuard } from '@/components/routing/CartGuard/CartGuard'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { ROUTES } from '@/lib/constants'

const HomePage = lazy(() => import('@/pages/HomePage/HomePage'))
const ShopPage = lazy(() => import('@/pages/ShopPage/ShopPage'))
const ProductDetailPage = lazy(
  () => import('@/pages/ProductDetailPage/ProductDetailPage'),
)
const CartPage = lazy(() => import('@/pages/CartPage/CartPage'))
const WishlistPage = lazy(() => import('@/pages/WishlistPage/WishlistPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage/CheckoutPage'))
const CheckoutSuccessPage = lazy(
  () => import('@/pages/CheckoutSuccessPage/CheckoutSuccessPage'),
)
const DashboardOrdersPage = lazy(
  () => import('@/pages/DashboardPage/DashboardOrdersPage'),
)
const DashboardProfilePage = lazy(
  () => import('@/pages/DashboardPage/DashboardProfilePage'),
)
const AboutPage = lazy(() => import('@/pages/AboutPage/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage/ContactPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'))
const DesignSystemPage = lazy(
  () => import('@/pages/DesignSystemPage/DesignSystemPage'),
)

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner size="lg" />
    </div>
  )
}

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<PageLoader />}>{element}</Suspense>
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: ROUTES.HOME, element: withSuspense(<HomePage />) },
          { path: ROUTES.SHOP, element: withSuspense(<ShopPage />) },
          { path: ROUTES.PRODUCT, element: withSuspense(<ProductDetailPage />) },
          { path: ROUTES.CART, element: withSuspense(<CartPage />) },
          { path: ROUTES.WISHLIST, element: withSuspense(<WishlistPage />) },
          {
            path: ROUTES.DASHBOARD,
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                element: <Navigate to={`${ROUTES.DASHBOARD}/orders`} replace />,
              },
              {
                path: 'orders',
                element: withSuspense(<DashboardOrdersPage />),
              },
              {
                path: 'profile',
                element: withSuspense(<DashboardProfilePage />),
              },
            ],
          },
          { path: ROUTES.ABOUT, element: withSuspense(<AboutPage />) },
          { path: ROUTES.CONTACT, element: withSuspense(<ContactPage />) },
          {
            path: ROUTES.DESIGN_SYSTEM,
            element: withSuspense(<DesignSystemPage />),
          },
          { path: '*', element: withSuspense(<NotFoundPage />) },
        ],
      },
      {
        element: <CheckoutLayout />,
        children: [
          {
            path: ROUTES.CHECKOUT,
            element: withSuspense(
              <CartGuard>
                <CheckoutPage />
              </CartGuard>,
            ),
          },
          {
            path: ROUTES.CHECKOUT_SUCCESS,
            element: withSuspense(<CheckoutSuccessPage />),
          },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
