import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button/Button'
import { Input } from '@/components/ui/Input/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'
import {
  checkoutSchema,
  type CheckoutFormData,
} from '@/features/checkout/schemas/checkoutSchema'
import { useToast } from '@/hooks/useToast'
import { formatCurrency } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'
import { useOrderStore } from '@/stores/orderStore'
import { calcCartTotals } from '@/lib/cart'

export function CheckoutForm() {
  const navigate = useNavigate()
  const { success, error: toastError } = useToast()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const addOrder = useOrderStore((state) => state.addOrder)

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const { shippingCost, tax, total } = calcCartTotals(subtotal)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: 'United States',
    },
  })

  const onSubmit = (data: CheckoutFormData) => {
    try {
      const order = addOrder({
        items,
        shipping: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          country: data.country,
        },
        subtotal,
        shippingCost,
        tax,
        total,
      })
      clearCart()
      success('Order placed successfully!')
      navigate(`${ROUTES.CHECKOUT_SUCCESS}?orderId=${order.id}`)
    } catch {
      toastError('Failed to place order')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Shipping Information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Input
            label="First Name"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last Name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
          <Input
            label="Email"
            type="email"
            error={errors.email?.message}
            className="sm:col-span-2"
            {...register('email')}
          />
          <Input
            label="Phone"
            type="tel"
            error={errors.phone?.message}
            className="sm:col-span-2"
            {...register('phone')}
          />
          <Input
            label="Address"
            error={errors.address?.message}
            className="sm:col-span-2"
            {...register('address')}
          />
          <Input label="City" error={errors.city?.message} {...register('city')} />
          <Input label="State" error={errors.state?.message} {...register('state')} />
          <Input
            label="ZIP Code"
            error={errors.zipCode?.message}
            {...register('zipCode')}
          />
          <Input
            label="Country"
            error={errors.country?.message}
            {...register('country')}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Name on Card"
            error={errors.cardName?.message}
            className="sm:col-span-2"
            {...register('cardName')}
          />
          <Input
            label="Card Number"
            placeholder="4242 4242 4242 4242"
            error={errors.cardNumber?.message}
            className="sm:col-span-2"
            {...register('cardNumber')}
          />
          <Input
            label="Expiry"
            placeholder="MM/YY"
            error={errors.expiry?.message}
            {...register('expiry')}
          />
          <Input
            label="CVV"
            placeholder="123"
            error={errors.cvv?.message}
            {...register('cvv')}
          />
        </CardContent>
      </Card>

      <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full">
        Place Order — {formatCurrency(total)}
      </Button>
    </form>
  )
}
