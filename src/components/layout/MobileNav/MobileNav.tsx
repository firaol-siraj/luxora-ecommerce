import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/uiStore'

const links = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Shop', href: ROUTES.SHOP },
  { label: 'Wishlist', href: ROUTES.WISHLIST },
  { label: 'Cart', href: ROUTES.CART },
  { label: 'Dashboard', href: ROUTES.DASHBOARD_ORDERS },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Contact', href: ROUTES.CONTACT },
]

export function MobileNav() {
  const isOpen = useUiStore((state) => state.isMobileNavOpen)
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 md:hidden"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col border-l border-border bg-surface p-6 shadow-lg md:hidden"
          >
            <div className="mb-8 flex items-center justify-between">
              <p className="text-lg font-semibold">Menu</p>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileNavOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-md px-3 py-2.5 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-surface-elevated text-foreground'
                        : 'text-foreground-muted hover:bg-surface-elevated hover:text-foreground',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
