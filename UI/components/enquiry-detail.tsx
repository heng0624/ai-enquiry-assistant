
import { Check, Sparkles, X, Loader2, BookOpen, AlertTriangle } from 'lucide-react'

import { Button } from '@/components/ui/button'

import {
  formatReceived,
  type Enquiry,
  type EnquiryStatus,
} from '@/lib/enquiries'

import { StatusBadge } from './status-badge'

type FAQSource = {
  category: string
  content: string
  relevance_score: number
  source_id: string
  title: string
}

type EnquiryDetailProps = {
  enquiry: Enquiry
  isGenerating: boolean
  faqSources: FAQSource[]
  needsHumanReview: boolean
  sourceCount: number
  onGenerateResponse: () => void
  onResponseChange: (value: string) => void
  onStatusChange: (status: EnquiryStatus) => void
}

export function EnquiryDetail({
  enquiry,
  isGenerating,
  faqSources,
  needsHumanReview,
  sourceCount,
  onGenerateResponse,
  onResponseChange,
  onStatusChange,
}: EnquiryDetailProps) {
  const responseId = `response-${enquiry.id}`

  return (
    <section
      aria-labelledby="detail-heading"
      className="flex flex-col rounded-lg border bg-card"
    >
      <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
        <h2 id="detail-heading" className="text-sm font-semibold">
          Enquiry details
        </h2>

        <StatusBadge status={enquiry.status} />
      </div>

      <div className="flex flex-col gap-5 p-5">
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Customer name</dt>
            <dd className="font-medium">{enquiry.name}</dd>
          </div>

          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">Email</dt>
            <dd className="truncate font-medium">
              <a
                href={`mailto:${enquiry.email}`}
                className="text-primary underline-offset-4 hover:underline"
              >
                {enquiry.email}
              </a>
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">Subject</dt>
            <dd className="font-medium">{enquiry.subject}</dd>
          </div>
        </dl>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-medium text-muted-foreground">
              Customer message
            </h3>

            <span className="text-xs text-muted-foreground">
              {formatReceived(enquiry.receivedAt)}
            </span>
          </div>

          <p className="rounded-md bg-secondary p-3 text-sm leading-relaxed">
            {enquiry.message}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={responseId}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
            >
              <Sparkles className="size-3.5 text-primary" />
              AI-generated response (editable)
            </label>

            <Button
              size="sm"
              variant="outline"
              onClick={onGenerateResponse}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="size-4" />
                  Generate AI
                </>
              )}
            </Button>
          </div>

          <textarea
            id={responseId}
            value={enquiry.aiResponse}
            onChange={(e) => onResponseChange(e.target.value)}
            rows={10}
            placeholder="Click Generate AI to prepare a suggested response..."
            className="w-full resize-y rounded-md border border-input bg-background p-3 text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
          />
        </div>

        {/* Human review warning */}
        {needsHumanReview && (
          <div className="flex gap-3 rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" />

            <div>
              <p className="text-sm font-semibold">
                Human review recommended
              </p>

              <p className="mt-1 text-xs leading-relaxed">
                No relevant FAQ information was found. Please verify the
                generated response before approving it.
              </p>
            </div>
          </div>
        )}

        {/* FAQ sources */}
        {sourceCount > 0 && (
          <div className="flex flex-col gap-3 rounded-md border p-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen className="size-4 text-primary" />
                Knowledge sources
              </h3>

              <span className="rounded-full bg-secondary px-2 py-1 text-xs font-medium">
                {sourceCount} sources
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              FAQ information retrieved to support the AI-generated response.
            </p>

            <div className="flex flex-col gap-3">
              {faqSources.map((source) => (
                <div
                  key={source.source_id}
                  className="rounded-md bg-secondary/60 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">
                      {source.title}
                    </p>

                    <span className="rounded bg-background px-2 py-1 text-xs text-muted-foreground">
                      {source.category}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {source.content}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Relevance score
                    </span>

                    <span className="text-xs font-semibold">
                      {(source.relevance_score * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {enquiry.status === 'Pending'
              ? 'Review the response before it is sent to the customer.'
              : `This response was ${enquiry.status.toLowerCase()}.`}
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onStatusChange('Rejected')}
              disabled={
                enquiry.status === 'Rejected' ||
                isGenerating ||
                !enquiry.aiResponse.trim()
              }
              className="flex-1 text-destructive hover:text-destructive sm:flex-none"
            >
              <X />
              Reject
            </Button>

            <Button
              onClick={() => onStatusChange('Approved')}
              disabled={
                enquiry.status === 'Approved' ||
                isGenerating ||
                !enquiry.aiResponse.trim()
              }
              className="flex-1 sm:flex-none"
            >
              <Check />
              Approve
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
