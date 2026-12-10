import { Inbox, LayoutDashboard, MessageSquareText } from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
  { label: 'Enquiries', href: '#enquiries', icon: Inbox },
]

export function AppSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-5">
        <span className="flex size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
          <MessageSquareText className="size-4" aria-hidden="true" />
        </span>
        <span className="font-semibold text-sidebar-accent-foreground">Enquiry Assistant</span>
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            aria-current={i === 0 ? 'page' : undefined}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground"
          >
            <item.icon className="size-4" aria-hidden="true" />
            {item.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <p className="text-sm font-medium text-sidebar-accent-foreground">Support Team</p>
        <p className="text-xs">support@company.com</p>
      </div>
    </aside>
  )
}

export function MobileHeader() {
  return (
    <header className="flex h-14 items-center justify-between bg-sidebar px-4 text-sidebar-foreground lg:hidden">
      <div className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
          <MessageSquareText className="size-4" aria-hidden="true" />
        </span>
        <span className="font-semibold text-sidebar-accent-foreground">Enquiry Assistant</span>
      </div>
      <nav aria-label="Main" className="flex items-center gap-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded-md px-2.5 py-1.5 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
