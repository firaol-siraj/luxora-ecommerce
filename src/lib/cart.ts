const SHIPPING = 9.99
const TAX_RATE = 0.08
const FREE_SHIPPING_THRESHOLD = 100

export function calcCartTotals(subtotal: number) {
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING
  const tax = subtotal * TAX_RATE
  const total = subtotal + shippingCost + tax
  return { subtotal, shippingCost, tax, total }
}

export function getFreeShippingRemaining(subtotal: number) {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return FREE_SHIPPING_THRESHOLD - subtotal
}
