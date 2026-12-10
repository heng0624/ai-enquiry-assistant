export type EnquiryStatus = 'Pending' | 'Approved' | 'Rejected'

export type Enquiry = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  aiResponse: string
  receivedAt: string
  status: EnquiryStatus
}

export const sampleEnquiries: Enquiry[] = [
  {
    id: 'ENQ-1048',
    name: 'Sarah Tan',
    email: 'sarah.tan@brightlogistics.com',
    subject: 'Bulk pricing for office chairs',
    message:
      'Hi, we are furnishing a new office for about 60 staff and are interested in your ergonomic chairs. Do you offer bulk pricing, and what is the expected delivery time for an order of this size?',
    aiResponse:
      'Hi Sarah,\n\nThank you for considering us for your new office. We do offer tiered bulk pricing for orders above 25 units, and an order of 60 chairs would qualify for a 12% discount.\n\nDelivery for orders of this size typically takes 7–10 working days, including installation. I would be happy to prepare a formal quotation if you can confirm the preferred model and delivery address.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-09T09:12:00',
    status: 'Pending',
  },
  {
    id: 'ENQ-1047',
    name: 'Daniel Lim',
    email: 'daniel.lim@gmail.com',
    subject: 'Warranty claim for standing desk',
    message:
      'My standing desk motor stopped working after 8 months. I still have the receipt. How do I make a warranty claim?',
    aiResponse:
      'Hi Daniel,\n\nWe are sorry to hear about the issue with your standing desk. Our desks come with a 3-year motor warranty, so your desk is fully covered.\n\nPlease reply with a photo of your receipt and a short video showing the issue, and our service team will arrange a replacement motor within 5 working days.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-09T08:40:00',
    status: 'Pending',
  },
  {
    id: 'ENQ-1046',
    name: 'Priya Nair',
    email: 'priya@studionair.co',
    subject: 'Showroom opening hours',
    message: 'Is your showroom open on Sundays? I would like to try a few chairs before buying.',
    aiResponse:
      'Hi Priya,\n\nYes, our showroom is open on Sundays from 10:00 AM to 6:00 PM. No appointment is needed, and our staff will be happy to help you find the right chair.\n\nWe look forward to seeing you.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-08T17:25:00',
    status: 'Approved',
  },
  {
    id: 'ENQ-1045',
    name: 'Marcus Wong',
    email: 'marcus.wong@kinetic.io',
    subject: 'Partnership proposal',
    message:
      'We run a co-working space chain and would like to discuss a long-term furniture supply partnership. Who is the right person to speak with?',
    aiResponse:
      'Hi Marcus,\n\nThank you for reaching out. We would be glad to discuss a supply partnership. I have forwarded your enquiry to our corporate sales team, who will contact you within 2 working days.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-08T14:02:00',
    status: 'Pending',
  },
  {
    id: 'ENQ-1044',
    name: 'Aisha Rahman',
    email: 'aisha.rahman@outlook.com',
    subject: 'Order delivery update',
    message: 'I placed order #58213 last week. Could you let me know when it will be delivered?',
    aiResponse:
      'Hi Aisha,\n\nThank you for your patience. Your order #58213 has been dispatched and is scheduled for delivery on Thursday, between 9:00 AM and 1:00 PM.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-08T11:18:00',
    status: 'Approved',
  },
  {
    id: 'ENQ-1043',
    name: 'Kevin Ong',
    email: 'kevin.ong@yahoo.com',
    subject: 'Refund for cancelled order',
    message: 'I cancelled my order yesterday. When will I receive my refund?',
    aiResponse:
      'Hi Kevin,\n\nYour refund has been processed and will appear in your account immediately.\n\nBest regards,\nCustomer Support Team',
    receivedAt: '2026-12-07T16:45:00',
    status: 'Rejected',
  },
]

export function formatReceived(iso: string) {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
