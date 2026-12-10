import { cn } from '@/lib/utils'
import type { EnquiryStatus } from '@/lib/enquiries'

const styles: Record<EnquiryStatus, string> = {
  Pending: 'bg-warning/10 text-warning ring-warning/25',
  Approved: 'bg-success/10 text-success ring-success/25',
  Rejected: 'bg-destructive/10 text-destructive ring-destructive/25',
}

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        styles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
