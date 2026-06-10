import { Input } from '@/components/ui/Input/Input'
import { Select } from '@/components/ui/Select/Select'
import type { Category, ProductSort } from '@/types/product.types'

interface ProductFiltersProps {
  categories: Category[]
  category: string
  sort: ProductSort
  minPrice: string
  maxPrice: string
  onCategoryChange: (category: string) => void
  onSortChange: (sort: ProductSort) => void
  onMinPriceChange: (value: string) => void
  onMaxPriceChange: (value: string) => void
  onClear: () => void
}

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'title', label: 'Name A-Z' },
]

export function ProductFilters({
  categories,
  category,
  sort,
  minPrice,
  maxPrice,
  onCategoryChange,
  onSortChange,
  onMinPriceChange,
  onMaxPriceChange,
  onClear,
}: ProductFiltersProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Filters</h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-accent hover:underline"
        >
          Clear all
        </button>
      </div>

      <Select
        label="Category"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        options={[
          { value: '', label: 'All Categories' },
          ...categories.map((cat) => ({
            value: cat.slug,
            label: cat.name,
          })),
        ]}
      />

      <Select
        label="Sort by"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as ProductSort)}
        options={sortOptions}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Min Price"
          type="number"
          min={0}
          placeholder="0"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
        />
        <Input
          label="Max Price"
          type="number"
          min={0}
          placeholder="999"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        />
      </div>
    </div>
  )
}
