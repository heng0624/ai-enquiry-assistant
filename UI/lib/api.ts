
import type { Enquiry, EnquiryStatus } from '@/lib/enquiries'

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'

export async function getEnquiries(): Promise<Enquiry[]> {
  const response = await fetch(`${API_URL}/api/enquiries`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Unable to retrieve enquiries.')
  }

  return response.json()
}

export async function generateAIResponse(id: string) {
  const response = await fetch(
    `${API_URL}/api/enquiries/${id}/generate-response`,
    { method: 'POST' }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to generate AI response.')
  }

  return data
}

export async function updateEnquiryDecision(
  id: string,
  aiResponse: string,
  status: EnquiryStatus
) {
  const response = await fetch(
    `${API_URL}/api/enquiries/${id}/decision`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        response: aiResponse,
        status: status.toLowerCase(),
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update enquiry.')
  }

  return data
}

export async function createEnquiry(enquiry: {
  customer_name: string
  email: string
  subject: string
  message: string
}) {
  const response = await fetch(`${API_URL}/api/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(enquiry),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Failed to submit enquiry.')
  }

  return data
}
