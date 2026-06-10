import { NavLink, Outlet } from 'react-router-dom'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'

const dashboardTabs = [
  { label: 'Orders', href: `${ROUTES.DASHBOARD}/orders` },
  { label: 'Profile', href: `${ROUTES.DASHBOARD}/profile` },
] as const

export function DashboardLayout() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: ROUTES.HOME },
          { label: 'Dashboard' },
        ]}
        className="mb-6"
      />

      <div className="mb-8">
        <h1 className="text-display-lg font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-foreground-muted">
          Manage your orders and account preferences.
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-56">
          <nav className="flex gap-2 lg:flex-col">
            {dashboardTabs.map((tab) => (
              <NavLink
                key={tab.href}
                to={tab.href}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground-muted hover:bg-surface-elevated hover:text-foreground',
                  )
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </section>
  )
}
