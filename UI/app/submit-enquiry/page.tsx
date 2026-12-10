
'use client'

import { useState, type FormEvent } from 'react'
import { createEnquiry } from '@/lib/api'

export default function SubmitEnquiryPage() {
  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      await createEnquiry(form)

      setSuccess(true)

      setForm({
        customer_name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Contact Us
          </h1>

          <p className="mt-3 text-slate-600">
            Have a question? Send us an enquiry and our team
            will get back to you.
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm sm:p-8">

          {success && (
            <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
              Your enquiry has been submitted successfully!
              Our team will review your message.
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name *
              </label>

              <input
                name="customer_name"
                value={form.customer_name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Subject *
              </label>

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="What is your enquiry about?"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Message *
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Please describe your enquiry..."
                className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Enquiry'}
            </button>

          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Thank you for contacting TechSolutions.
        </p>

      </div>
    </main>
  )
}
