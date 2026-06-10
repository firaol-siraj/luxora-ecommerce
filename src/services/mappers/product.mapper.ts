import type {
  DummyJsonProduct,
  DummyJsonProductResponse,
  DummyJsonReview,
} from '@/types/api.types'
import type { Product, ProductReview } from '@/types/product.types'

export function mapProduct(dto: DummyJsonProduct | DummyJsonProductResponse): Product {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    price: dto.price,
    discountPercentage: dto.discountPercentage,
    rating: dto.rating,
    stock: dto.stock,
    brand: dto.brand,
    category: dto.category,
    thumbnail: dto.thumbnail,
    images: dto.images,
  }
}

export function mapProducts(dtos: DummyJsonProduct[]): Product[] {
  return dtos.map(mapProduct)
}

export function mapReview(dto: DummyJsonReview): ProductReview {
  return {
    rating: dto.rating,
    comment: dto.comment,
    date: dto.date,
    reviewerName: dto.reviewerName,
  }
}
