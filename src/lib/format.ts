export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatCategory(category: string | { name: string; slug?: string }) {
  if (typeof category === 'object' && category !== null) {
    return category.name
  }
  if (typeof category !== 'string') {
    return ''
  }
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function calcDiscountedPrice(price: number, discountPercentage: number) {
  return price - (price * discountPercentage) / 100
}
