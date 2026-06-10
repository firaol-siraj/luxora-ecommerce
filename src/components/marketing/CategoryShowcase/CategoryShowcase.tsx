import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { shopPath } from '@/lib/routes'
import { useCategories } from '@/features/products/hooks/useCategories'
import { Skeleton } from '@/components/ui/Skeleton/Skeleton'

export function CategoryShowcase() {
  const { data: categories, isLoading } = useCategories()
  const displayed = categories?.slice(0, 6) ?? []

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-heading-lg font-semibold tracking-tight">
          Shop by Category
        </h2>
        <p className="mt-2 text-foreground-muted">
          Explore our curated collections
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/2] w-full" rounded="lg" />
            ))
          : displayed.map((category, i) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={shopPath({ category: category.slug })}
                  className="group flex aspect-[3/2] items-end overflow-hidden rounded-lg border border-border bg-surface-elevated p-6 transition-colors hover:border-accent/30 hover:bg-accent-muted/30"
                >
                  <span className="text-lg font-semibold transition-colors group-hover:text-accent">
                    {category.name}
                  </span>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  )
}
