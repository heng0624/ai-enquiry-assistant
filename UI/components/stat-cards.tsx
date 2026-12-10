import { CheckCircle2, Clock, Inbox } from 'lucide-react'

type StatCardsProps = { total: number; pending: number; approved: number }

export function StatCards({ total, pending, approved }: StatCardsProps) {
  const stats = [
    { label: 'Total enquiries', value: total, icon: Inbox },
    { label: 'Pending enquiries', value: pending, icon: Clock },
    { label: 'Approved responses', value: approved, icon: CheckCircle2 },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-center justify-between rounded-lg border bg-card p-5">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-semibold text-primary">{stat.value}</p>
          </div>
          <span className="flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <stat.icon className="size-5" aria-hidden="true" />
          </span>
        </div>
      ))}
    </div>
  )
}
