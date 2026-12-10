
'use client'

import { useEffect, useMemo, useState } from 'react'

import type { Enquiry, EnquiryStatus } from '@/lib/enquiries'

import {
  getEnquiries,
  generateAIResponse,
  updateEnquiryDecision,
} from '@/lib/api'

import { EnquiriesTable } from './enquiries-table'
import { EnquiryDetail } from './enquiry-detail'
import { StatCards } from './stat-cards'
import { WorkflowSteps } from './workflow-steps'

const PAGE_SIZE = 10
type FAQSource = {
  category: string
  content: string
  relevance_score: number
  source_id: string
  title: string
}

export function EnquiryDashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [selectedId, setSelectedId] = useState('')

  const [loading, setLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [faqSources, setFaqSources] = useState<FAQSource[]>([])
  const [needsHumanReview, setNeedsHumanReview] = useState(false)
  const [sourceCount, setSourceCount] = useState(0)
  const [error, setError] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  // Load enquiries from Flask API
  async function loadEnquiries() {
    try {
      setError('')

      const data = await getEnquiries()

      setEnquiries(data)

      setSelectedId((currentId) => {
        if (data.some((item) => item.id === currentId)) {
          return currentId
        }

        return data[0]?.id ?? ''
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load enquiries.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEnquiries()
  }, [])
  
  useEffect(() => {
  setFaqSources([])
  setNeedsHumanReview(false)
  setSourceCount(0)
}, [selectedId])

  // Dashboard statistics
  const pending = enquiries.filter(
    (item) => item.status === 'Pending'
  ).length

  const approved = enquiries.filter(
    (item) => item.status === 'Approved'
  ).length

  // Update selected enquiry response
  function updateSelectedResponse(value: string) {
    setEnquiries((previous) =>
      previous.map((item) =>
        item.id === selectedId
          ? { ...item, aiResponse: value }
          : item
      )
    )
  }

  async function handleGenerateResponse() {
  if (!selected) return

  try {
    setIsGenerating(true)
    setError('')

    // Clear previous FAQ information
    setFaqSources([])
    setNeedsHumanReview(false)
    setSourceCount(0)

    const result = await generateAIResponse(selected.id)

    // Save AI-generated response
    setEnquiries((previous) =>
      previous.map((item) =>
        item.id === selected.id
          ? {
              ...item,
              aiResponse: result.aiResponse,
              status: 'Pending',
            }
          : item
      )
    )

    // Save FAQ information
    setFaqSources(result.faqSources ?? [])
    setNeedsHumanReview(result.needsHumanReview ?? false)
    setSourceCount(result.sourceCount ?? 0)

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'Failed to generate AI response.'
    )
  } finally {
    setIsGenerating(false)
  }
}
  // Approve or reject AI response
  async function handleStatusChange(status: EnquiryStatus) {
    if (!selected) return

    try {
      setError('')

      await updateEnquiryDecision(
        selected.id,
        selected.aiResponse,
        status
      )

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === selected.id
            ? { ...item, status }
            : item
        )
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update enquiry.'
      )
    }
  }

  // Search, filter and sort
  const filteredEnquiries = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return enquiries
      .filter((enquiry) => {
        const matchesSearch =
          enquiry.name.toLowerCase().includes(query) ||
          enquiry.email.toLowerCase().includes(query) ||
          enquiry.subject.toLowerCase().includes(query)

        const matchesStatus =
          statusFilter === 'All' ||
          enquiry.status === statusFilter

        return matchesSearch && matchesStatus
      })
      .sort((a, b) => {
        const dateA = new Date(a.receivedAt).getTime()
        const dateB = new Date(b.receivedAt).getTime()

        return sortOrder === 'newest'
          ? dateB - dateA
          : dateA - dateB
      })
  }, [enquiries, searchQuery, statusFilter, sortOrder])

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredEnquiries.length / PAGE_SIZE
  )

  const startIndex = (currentPage - 1) * PAGE_SIZE

  const paginatedEnquiries = filteredEnquiries.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )

  // Keep selected enquiry within the current page
  useEffect(() => {
    if (paginatedEnquiries.length === 0) {
      setSelectedId('')
      return
    }

    const selectedIsOnCurrentPage = paginatedEnquiries.some(
      (item) => item.id === selectedId
    )

    if (!selectedIsOnCurrentPage) {
      setSelectedId(paginatedEnquiries[0].id)
    }
  }, [currentPage, filteredEnquiries, selectedId])

  // Selected enquiry
  const selected = paginatedEnquiries.find(
    (item) => item.id === selectedId
  )

  // Reset pagination when search or filters change
  function handleSearchChange(value: string) {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  function handleStatusFilterChange(value: string) {
    setStatusFilter(value)
    setCurrentPage(1)
  }

  function handleSortChange(value: string) {
    setSortOrder(value)
    setCurrentPage(1)
  }

  // Clear all filters
  function clearFilters() {
    setSearchQuery('')
    setStatusFilter('All')
    setSortOrder('newest')
    setCurrentPage(1)
  }

  // Pagination navigation
  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return

    setCurrentPage(page)
  }

  return (
    <div id="dashboard" className="flex flex-col gap-6">

      {/* Error message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />
            <p className="text-sm text-muted-foreground">
              Loading enquiries...
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Statistics */}
          <StatCards
            total={enquiries.length}
            pending={pending}
            approved={approved}
          />

          {/* Workflow */}
          <WorkflowSteps />

          {/* Search and filter */}
          <div className="flex flex-col gap-4 rounded-xl border bg-card p-4">

            <div>
              <h2 className="text-lg font-semibold">
                Enquiry Management
              </h2>

              <p className="text-sm text-muted-foreground">
                Search, filter and manage customer enquiries.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">

              {/* Search */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Search enquiries
                </label>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) =>
                    handleSearchChange(e.target.value)
                  }
                  placeholder="Search name, email or subject..."
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Status filter */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Filter by status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    handleStatusFilterChange(e.target.value)
                  }
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="All">All statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {/* Sorting */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Sort by date
                </label>

                <select
                  value={sortOrder}
                  onChange={(e) =>
                    handleSortChange(e.target.value)
                  }
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">

              <p className="text-sm text-muted-foreground">
                Showing {filteredEnquiries.length === 0 ? 0 : startIndex + 1}
                {' - '}
                {Math.min(startIndex + PAGE_SIZE, filteredEnquiries.length)}
                {' '}of {filteredEnquiries.length} matching enquiries
                {' '}({enquiries.length} total)
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-primary hover:underline"
              >
                Clear filters
              </button>

            </div>
          </div>

          {/* Enquiry content */}
          {enquiries.length === 0 ? (

            <div className="rounded-xl border border-dashed p-10 text-center">
              <h3 className="mb-2 text-lg font-semibold">
                No enquiries yet
              </h3>

              <p className="text-sm text-muted-foreground">
                Customer enquiries will appear here after submission.
              </p>
            </div>

          ) : filteredEnquiries.length === 0 ? (

            <div className="rounded-xl border border-dashed p-10 text-center">
              <h3 className="mb-2 text-lg font-semibold">
                No matching enquiries found
              </h3>

              <p className="mb-4 text-sm text-muted-foreground">
                Try changing your search keyword or status filter.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>

          ) : (
            <>
              {/* Table and detail panel */}
              <div className="grid items-start gap-6 xl:grid-cols-5">

                <div className="min-w-0 xl:col-span-3">
                  <EnquiriesTable
                    enquiries={paginatedEnquiries}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                </div>

                <div className="min-w-0 xl:col-span-2">
                  {selected && (
                    <EnquiryDetail
  key={selected.id}
  enquiry={selected}
  isGenerating={isGenerating}
  faqSources={faqSources}
  needsHumanReview={needsHumanReview}
  sourceCount={sourceCount}
  onGenerateResponse={handleGenerateResponse}
  onResponseChange={updateSelectedResponse}
  onStatusChange={handleStatusChange}
/>
                  )}
                </div>

              </div>

              {/* Pagination controls */}
              <div className="flex flex-col items-center justify-between gap-4 rounded-xl border bg-card p-4 sm:flex-row">

                <p className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                  {' '}· {PAGE_SIZE} enquiries per page
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">

                  {/* Previous */}
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="rounded-md border px-3 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  {/* Page numbers */}
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-current={
                        currentPage === page ? 'page' : undefined
                      }
                      className={`h-9 min-w-9 rounded-md border px-3 text-sm font-medium transition ${
                        currentPage === page
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  {/* Next */}
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-md border px-3 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>

                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
