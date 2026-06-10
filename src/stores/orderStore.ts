import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/lib/constants'
import type { Order, ShippingAddress } from '@/types/order.types'
import type { CartItem } from '@/types/cart.types'

interface OrderState {
  orders: Order[]
  addOrder: (params: {
    items: CartItem[]
    shipping: ShippingAddress
    subtotal: number
    shippingCost: number
    tax: number
    total: number
  }) => Order
  getOrder: (id: string) => Order | undefined
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: ({ items, shipping, subtotal, shippingCost, tax, total }) => {
        const order: Order = {
          id: `ORD-${Date.now()}`,
          createdAt: new Date().toISOString(),
          items: [...items],
          shipping,
          subtotal,
          shippingCost,
          tax,
          total,
          status: 'processing',
        }
        set((state) => ({ orders: [order, ...state.orders] }))
        return order
      },
      getOrder: (id) => get().orders.find((order) => order.id === id),
    }),
    { name: STORAGE_KEYS.ORDERS },
  ),
)
