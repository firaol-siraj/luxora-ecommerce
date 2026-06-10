import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/lib/constants'
import type { Product } from '@/types/product.types'

export interface WishlistItem {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}

interface WishlistState {
  items: WishlistItem[]
  addItem: (product: Product) => void
  removeItem: (id: number) => void
  toggleItem: (product: Product) => void
  isInWishlist: (id: number) => boolean
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          if (state.items.some((item) => item.id === product.id)) return state
          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                category: product.category,
              },
            ],
          }
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      toggleItem: (product) => {
        const exists = get().items.some((item) => item.id === product.id)
        if (exists) get().removeItem(product.id)
        else get().addItem(product)
      },
      isInWishlist: (id) => get().items.some((item) => item.id === id),
      clearWishlist: () => set({ items: [] }),
    }),
    { name: STORAGE_KEYS.WISHLIST },
  ),
)
