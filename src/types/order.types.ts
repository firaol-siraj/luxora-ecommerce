import type { CartItem } from '@/types/cart.types'

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface PaymentInfo {
  cardName: string
  cardNumber: string
  expiry: string
  cvv: string
}

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  shipping: ShippingAddress
  subtotal: number
  shippingCost: number
  tax: number
  total: number
  status: 'processing' | 'shipped' | 'delivered'
}
