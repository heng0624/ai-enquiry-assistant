import { AppSidebar, MobileHeader } from '@/components/app-sidebar'
import { EnquiryDashboard } from '@/components/enquiry-dashboard'

export default function Page() {
  return (
    <div className="flex min-h-dvh">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader />
        <main className="flex flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold text-balance">Dashboard</h1>
            <p className="text-sm text-muted-foreground text-pretty">
              Review website enquiries and approve AI-generated replies before they are sent.
            </p>
          </header>
          <EnquiryDashboard />
        </main>
      </div>
    </div>
  )
}
