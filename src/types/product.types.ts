export interface Category {
  slug: string
  name: string
}

export interface Product {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}

export interface ProductReview {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export interface ProductFilters {
  category?: string
  q?: string
  sort?: ProductSort
  minPrice?: number
  maxPrice?: number
  page?: number
  limit?: number
}

export type ProductSort =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'title'
