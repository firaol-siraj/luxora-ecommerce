import { z } from 'zod'

export const shippingSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(4, 'ZIP code is required'),
  country: z.string().min(2, 'Country is required'),
})

export const paymentSchema = z.object({
  cardName: z.string().min(2, 'Name on card is required'),
  cardNumber: z
    .string()
    .min(16, 'Card number must be 16 digits')
    .max(19, 'Invalid card number'),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format'),
  cvv: z.string().min(3, 'CVV is required').max(4, 'Invalid CVV'),
})

export const checkoutSchema = shippingSchema.merge(paymentSchema)

export type CheckoutFormData = z.infer<typeof checkoutSchema>
export type ShippingFormData = z.infer<typeof shippingSchema>
export type PaymentFormData = z.infer<typeof paymentSchema>
