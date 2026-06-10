import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { Input } from '@/components/ui/Input/Input'
import { useToast } from '@/hooks/useToast'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const { success, error } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) {
      error('Please enter a valid email')
      return
    }
    success('Subscribed to newsletter!')
    setEmail('')
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-xl border border-border bg-glass p-8 backdrop-blur-xl md:p-12"
      >
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-heading-lg font-semibold tracking-tight">
            Stay in the Loop
          </h2>
          <p className="mt-2 text-foreground-muted">
            Get exclusive offers and new arrivals delivered to your inbox.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </motion.div>
    </section>
  )
}
