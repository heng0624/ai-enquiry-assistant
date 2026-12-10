import { cn } from '@/lib/utils'
import { formatReceived, type Enquiry } from '@/lib/enquiries'
import { StatusBadge } from './status-badge'

type EnquiriesTableProps = {
  enquiries: Enquiry[]
  selectedId: string
  onSelect: (id: string) => void
}

export function EnquiriesTable({ enquiries, selectedId, onSelect }: EnquiriesTableProps) {
  return (
    <section id="enquiries" aria-labelledby="recent-heading" className="flex flex-col rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <h2 id="recent-heading" className="text-sm font-semibold">
          Recent enquiries
        </h2>
        <span className="text-xs text-muted-foreground">Select a row to review</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-2.5 font-medium">Customer</th>
              <th scope="col" className="hidden px-5 py-2.5 font-medium md:table-cell">Subject</th>
              <th scope="col" className="hidden px-5 py-2.5 font-medium sm:table-cell">Received</th>
              <th scope="col" className="px-5 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => {
              const selected = enquiry.id === selectedId
              return (
                <tr
                  key={enquiry.id}
                  onClick={() => onSelect(enquiry.id)}
                  aria-selected={selected}
                  className={cn(
                    'cursor-pointer border-t transition-colors hover:bg-secondary',
                    selected && 'bg-accent hover:bg-accent',
                  )}
                >
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelect(enquiry.id)
                      }}
                      className="flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                    >
                      <span className="font-medium">{enquiry.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{enquiry.id}</span>
                    </button>
                  </td>
                  <td className="hidden max-w-64 truncate px-5 py-3 text-muted-foreground md:table-cell">
                    {enquiry.subject}
                  </td>
                  <td className="hidden whitespace-nowrap px-5 py-3 text-muted-foreground sm:table-cell">
                    {formatReceived(enquiry.receivedAt)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={enquiry.status} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
