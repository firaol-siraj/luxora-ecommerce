import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { ProductGrid } from '@/components/product/ProductGrid/ProductGrid'
import { ProductFilters } from '@/components/product/ProductFilters/ProductFilters'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { Button } from '@/components/ui/Button/Button'
import { EmptyState } from '@/components/ui/EmptyState/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { Pagination } from '@/components/ui/Pagination/Pagination'
import { Input } from '@/components/ui/Input/Input'
import { Search } from 'lucide-react'
import { useProducts } from '@/features/products/hooks/useProducts'
import { useCategories } from '@/features/products/hooks/useCategories'
import { ROUTES } from '@/lib/constants'
import type { ProductSort } from '@/types/product.types'

const LIMIT = 12

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: categories = [] } = useCategories()

  const category = searchParams.get('category') ?? ''
  const q = searchParams.get('q') ?? ''
  const sort = (searchParams.get('sort') as ProductSort) ?? 'default'
  const page = Number(searchParams.get('page') ?? '1')
  const minPrice = searchParams.get('minPrice') ?? ''
  const maxPrice = searchParams.get('maxPrice') ?? ''

  const filters = useMemo(
    () => ({
      category: category || undefined,
      q: q || undefined,
      sort,
      page,
      limit: LIMIT,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    }),
    [category, q, sort, page, minPrice, maxPrice],
  )

  const { data, isLoading, isError, refetch } = useProducts(filters)
  const totalPages = data ? Math.ceil(data.total / LIMIT) : 1

  const updateParam = useCallback(
    (key: string, value: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        if (key !== 'page') next.delete('page')
        return next
      })
    },
    [setSearchParams],
  )

  const clearFilters = () => setSearchParams({})

  const filterPanel = (
    <ProductFilters
      categories={categories}
      category={category}
      sort={sort}
      minPrice={minPrice}
      maxPrice={maxPrice}
      onCategoryChange={(v) => updateParam('category', v)}
      onSortChange={(v) => updateParam('sort', v)}
      onMinPriceChange={(v) => updateParam('minPrice', v)}
      onMaxPriceChange={(v) => updateParam('maxPrice', v)}
      onClear={clearFilters}
    />
  )

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: 'Home', href: ROUTES.HOME }, { label: 'Shop' }]}
        className="mb-6"
      />

      <div className="mb-8">
        <h1 className="text-display-lg font-semibold tracking-tight">Shop</h1>
        {data && (
          <p className="mt-2 text-foreground-muted">
            {data.total} product{data.total !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Input
          placeholder="Search products..."
          defaultValue={q}
          leftIcon={<Search className="h-4 w-4" />}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              updateParam('q', (e.target as HTMLInputElement).value)
            }
          }}
          className="flex-1"
        />
        <MobileFilterButton>{filterPanel}</MobileFilterButton>
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-56 shrink-0 lg:block">{filterPanel}</aside>

        <div className="min-w-0 flex-1">
          {isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : !isLoading && data?.products.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters or search query."
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              }
            />
          ) : (
            <>
              <ProductGrid products={data?.products ?? []} isLoading={isLoading} />
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={(p) => updateParam('page', String(p))}
                className="mt-10"
              />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function MobileFilterButton({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="secondary"
        className="gap-2 lg:hidden"
        onClick={() => setIsOpen(true)}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-xl bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Filters</h3>
              <button type="button" onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </div>
        </div>
      )}
    </>
  )
}
