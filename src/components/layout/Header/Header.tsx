import { Heart, Menu } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { CartIcon } from '@/components/layout/CartIcon/CartIcon'
import { SearchBar } from '@/components/layout/SearchBar/SearchBar'
import { ThemeToggle } from '@/components/ui/ThemeToggle/ThemeToggle'
import { APP_NAME, ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/uiStore'

const navLinks = [
  { label: 'Shop', href: ROUTES.SHOP },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Contact', href: ROUTES.CONTACT },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative text-sm font-medium text-foreground-muted transition-colors hover:text-foreground',
    isActive &&
      'text-foreground after:absolute after:-bottom-[1.35rem] after:left-0 after:h-0.5 after:w-full after:bg-foreground',
  )

export function Header() {
  const toggleMobileNav = useUiStore((state) => state.toggleMobileNav)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-glass backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            to={ROUTES.HOME}
            className="shrink-0 text-lg font-semibold tracking-tight text-foreground"
          >
            {APP_NAME}
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.href} to={link.href} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to={ROUTES.WISHLIST}
            aria-label="Wishlist"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <CartIcon />
          <button
            type="button"
            onClick={toggleMobileNav}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
