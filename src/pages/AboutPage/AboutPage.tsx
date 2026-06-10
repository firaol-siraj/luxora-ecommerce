import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FeatureStrip } from '@/components/marketing/FeatureStrip/FeatureStrip'
import { Button } from '@/components/ui/Button/Button'
import { ROUTES } from '@/lib/constants'

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Our Story
          </p>
          <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
            Redefining Premium Shopping
          </h1>
          <p className="mt-6 text-body-lg text-foreground-muted leading-relaxed">
            LUXORA was born from a simple belief: online shopping should feel as
            refined as walking into a flagship store. We curate products that meet
            our exacting standards for quality, design, and craftsmanship.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-heading-md font-semibold">Our Mission</h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              To deliver an exceptional ecommerce experience that combines
              premium product curation with cutting-edge frontend technology.
              Every interaction — from browsing to checkout — is designed to be
              seamless, beautiful, and effortless.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-video rounded-xl bg-gradient-to-br from-accent-muted to-surface-elevated"
          />
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-3">
          {[
            {
              title: 'Quality First',
              desc: 'Every product is hand-selected for excellence.',
            },
            {
              title: 'Customer Obsessed',
              desc: 'Your experience drives every decision we make.',
            },
            {
              title: 'Innovation',
              desc: 'Built with modern tech for a faster, smoother shop.',
            },
          ].map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border bg-surface p-6"
            >
              <h3 className="font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm text-foreground-muted">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link to={ROUTES.SHOP}>
            <Button size="lg">Explore Collection</Button>
          </Link>
        </div>
      </section>
      <FeatureStrip />
    </>
  )
}
