import { Mail, Search } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card/Card'
import { Input } from '@/components/ui/Input/Input'
import { ProductCardSkeleton, Skeleton } from '@/components/ui/Skeleton/Skeleton'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { useToast } from '@/hooks/useToast'

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-heading-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-foreground-muted">{description}</p>
      </div>
      {children}
    </section>
  )
}

export default function DesignSystemPage() {
  const { success, error, warning, info } = useToast()
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  const handleValidate = () => {
    if (!email.includes('@')) {
      setEmailError('Please enter a valid email address.')
      error('Validation failed')
      return
    }
    setEmailError('')
    success('Form validated successfully')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-16">
        <Badge variant="accent">Milestone 2</Badge>
        <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
          Design System
        </h1>
        <p className="mt-3 max-w-2xl text-body-lg text-foreground-muted">
          LUXORA UI primitives — tokens, typography, and reusable components
          used across the entire application.
        </p>
      </div>

      <div className="space-y-20">
        <Section
          title="Typography"
          description="Semantic type scale for headings and body copy."
        >
          <Card>
            <CardContent className="space-y-4">
              <p className="text-display-xl font-semibold tracking-tight">
                Display XL
              </p>
              <p className="text-display-lg font-semibold tracking-tight">
                Display Large
              </p>
              <p className="text-heading-lg font-semibold">Heading Large</p>
              <p className="text-heading-md font-semibold">Heading Medium</p>
              <p className="text-body-lg text-foreground-muted">
                Body large — lead paragraphs and hero subcopy.
              </p>
              <p className="text-body-md">Body medium — default paragraph text.</p>
              <p className="text-body-sm text-foreground-muted">
                Body small — metadata and secondary info.
              </p>
              <p className="text-caption font-medium uppercase tracking-widest text-foreground-subtle">
                Overline Label
              </p>
            </CardContent>
          </Card>
        </Section>

        <Section
          title="Buttons"
          description="Primary actions, secondary actions, and loading states."
        >
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button isLoading>Loading</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
        </Section>

        <Section
          title="Badges"
          description="Status indicators for products, orders, and labels."
        >
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="accent">New</Badge>
            <Badge variant="success">In Stock</Badge>
            <Badge variant="warning">Low Stock</Badge>
            <Badge variant="error">Sale</Badge>
          </div>
        </Section>

        <Section
          title="Inputs"
          description="Accessible form fields with labels, hints, and errors."
        >
          <div className="grid max-w-xl gap-6">
            <Input
              label="Search"
              placeholder="Search products..."
              leftIcon={<Search className="h-4 w-4" />}
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="h-4 w-4" />}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={emailError}
              hint="We'll never share your email."
            />
            <Button onClick={handleValidate}>Validate Email</Button>
          </div>
        </Section>

        <Section
          title="Cards"
          description="Surface containers for grouping related content."
        >
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Premium Collection</CardTitle>
              <CardDescription>
                Curated products for the modern shopper.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground-muted">
                Cards use elevated surfaces with subtle borders in dark mode.
              </p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Explore</Button>
            </CardFooter>
          </Card>
        </Section>

        <Section
          title="Loading States"
          description="Skeletons and spinners for async content."
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex items-center gap-4">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
            <ProductCardSkeleton />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" rounded="lg" />
            <Skeleton className="h-10 w-10" rounded="full" />
          </div>
        </Section>

        <Section
          title="Toasts"
          description="Global notifications for user feedback."
        >
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => success('Added to cart')}>
              Success
            </Button>
            <Button variant="secondary" onClick={() => error('Something went wrong')}>
              Error
            </Button>
            <Button variant="secondary" onClick={() => warning('Low stock remaining')}>
              Warning
            </Button>
            <Button variant="secondary" onClick={() => info('New collection available')}>
              Info
            </Button>
          </div>
        </Section>

        <Section
          title="Color Tokens"
          description="Semantic palette swatches for light and dark themes."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ['background', 'bg-background'],
                ['surface', 'bg-surface'],
                ['accent', 'bg-accent'],
                ['success', 'bg-success'],
                ['warning', 'bg-warning'],
                ['error', 'bg-error'],
              ] as const
            ).map(([label, className]) => (
              <div key={label} className="space-y-2">
                <div
                  className={`h-16 rounded-lg border border-border ${className}`}
                />
                <p className="text-xs text-foreground-muted">{label}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}
