import { useState } from 'react'
import { RESTAURANT } from '../constants/restaurant'
import { submitContactMessage } from '../firebase/contactService'
import { usePageTitle } from '../hooks/usePageTitle'
import FormField, { inputClass } from '../components/FormField'

const initialForm = { name: '', phone: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  usePageTitle('Contact', `Contact ${RESTAURANT.name}. Visit us or send a message.`)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      await submitContactMessage({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      })
      setSubmitted(true)
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setSubmitError('Failed to send message. Please try again or call us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <section className="border-b border-stone-800 bg-smoke py-16">
        <div className="section-container text-center">
          <h1 className="section-title">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-xl text-stone-400">
            Visit us, call us, or send a message. We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-container py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl border border-stone-800 bg-smoke p-6">
              <h2 className="text-xl font-semibold text-stone-200">Visit Us</h2>
              <p className="mt-3 text-stone-400">{RESTAURANT.address}</p>
              <a
                href={`tel:${RESTAURANT.phone.replace(/\s/g, '')}`}
                className="mt-2 block text-bbq-400 hover:underline"
              >
                {RESTAURANT.phone}
              </a>
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="mt-1 block text-stone-400 hover:text-bbq-400"
              >
                {RESTAURANT.email}
              </a>
              <p className="mt-3 text-sm text-stone-500">{RESTAURANT.hours}</p>
            </div>

            <div className="overflow-hidden rounded-xl border border-stone-800">
              <iframe
                title="Restaurant location"
                src={RESTAURANT.mapEmbedUrl}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-smoke p-6">
            <h2 className="text-xl font-semibold text-stone-200">Send a Message</h2>
            <p className="mt-1 text-sm text-stone-400">We typically reply within a few hours.</p>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-green-800 bg-green-900/20 p-4 text-green-300">
                Message sent successfully! We&apos;ll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <FormField label="Your Name" id="name" error={errors.name} required>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your name"
                  />
                </FormField>

                <FormField label="Phone" id="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="03XX XXXXXXX (optional)"
                  />
                </FormField>

                <FormField label="Email" id="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@email.com (optional)"
                  />
                </FormField>

                <FormField label="Message" id="message" error={errors.message} required>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="How can we help?"
                  />
                </FormField>

                {submitError && (
                  <p className="text-sm text-red-400">{submitError}</p>
                )}

                <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
