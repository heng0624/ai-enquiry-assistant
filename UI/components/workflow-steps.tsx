import { ArrowRight, Bot, Mail, ScanSearch, UserCheck } from 'lucide-react'
import { Fragment } from 'react'

const steps = [
  { label: 'Customer Enquiry', description: 'Received from website form', icon: Mail },
  { label: 'AI Analysis', description: 'Intent and details identified', icon: ScanSearch },
  { label: 'AI Response', description: 'Draft reply generated', icon: Bot },
  { label: 'Human Approval', description: 'Reviewed before sending', icon: UserCheck },
]

export function WorkflowSteps() {
  return (
    <section aria-labelledby="workflow-heading" className="rounded-lg border bg-card p-5">
      <h2 id="workflow-heading" className="text-sm font-semibold">
        How enquiries are handled
      </h2>
      <ol className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        {steps.map((step, i) => (
          <Fragment key={step.label}>
            <li className="flex flex-1 items-center gap-3 rounded-md bg-secondary p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <step.icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium">{step.label}</p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </li>
            {i < steps.length - 1 && (
              <ArrowRight
                className="size-4 shrink-0 rotate-90 self-center text-muted-foreground md:rotate-0"
                aria-hidden="true"
              />
            )}
          </Fragment>
        ))}
      </ol>
    </section>
  )
}
