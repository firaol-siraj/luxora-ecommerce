import { Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm/ContactForm'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@luxora.com' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
  { icon: MapPin, label: 'Address', value: '123 Premium Ave, New York, NY' },
]

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-display-lg font-semibold tracking-tight">
          Get in Touch
        </h1>
        <p className="mt-3 text-foreground-muted">
          Have a question? We would love to hear from you.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-4">
          {contactInfo.map((item) => (
            <Card key={item.label}>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">{item.label}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold">FAQ</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-medium">What is your return policy?</dt>
                  <dd className="mt-1 text-foreground-muted">
                    30-day hassle-free returns on all items.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">How long does shipping take?</dt>
                  <dd className="mt-1 text-foreground-muted">
                    3-5 business days domestically. Free on orders over $100.
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
