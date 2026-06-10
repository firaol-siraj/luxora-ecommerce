export interface DummyJsonProduct {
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

export interface DummyJsonProductsResponse {
  products: DummyJsonProduct[]
  total: number
  skip: number
  limit: number
}

export interface DummyJsonProductResponse {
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
  reviews?: DummyJsonReview[]
}

export interface DummyJsonCategory {
  slug: string
  name: string
  url: string
}

export interface DummyJsonReview {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}
