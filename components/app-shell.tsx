'use client'

import { useState, type ComponentType } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, LogOut, Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { NotificationsPanel } from './notifications-panel'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export type NavItem = {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
}

export function AppShell({
  navItems,
  user,
  children,
}: {
  navItems: NavItem[]
  user: { name: string; role: string; initials: string }
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { notifications } = useStore()
  const unread = notifications.filter((n) => !n.read).length

  const isActive = (href: string) =>
    href === pathname || (href !== '/' && pathname.startsWith(href + '/'))

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 bg-brand px-4 text-brand-foreground shadow-sm md:px-6">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="grid size-9 place-items-center rounded-md text-white/90 transition hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link href={navItems[0]?.href ?? '/'} className="flex items-center">
          <Logo />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="ml-1 hidden size-9 place-items-center rounded-md text-white/90 transition hover:bg-white/10 md:grid"
          aria-label="Toggle navigation menu"
        >
          <Menu className="size-5" />
        </button>

        <div className="ml-auto flex items-center gap-2 md:gap-4">
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative grid size-9 place-items-center rounded-md text-white/90 transition hover:bg-white/10"
              aria-label="Open notifications"
            >
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-warning px-1 text-[10px] font-bold text-warning-foreground">
                  {unread}
                </span>
              )}
            </button>
            {notifOpen && (
              <NotificationsPanel onClose={() => setNotifOpen(false)} />
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-white/20 text-sm font-semibold">
              {user.initials}
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold">{user.name}</span>
              <span className="block text-xs text-white/70">{user.role}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-16 z-30 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card transition-transform md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <nav className="flex h-full flex-col gap-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition',
                  active
                    ? 'bg-secondary text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="size-[18px]" />
                {item.label}
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => router.push('/')}
            className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-danger-soft hover:text-danger"
          >
            <LogOut className="size-[18px]" />
            Logout
          </button>
        </nav>
      </aside>

      {/* Content */}
      <main className="px-4 pb-12 pt-20 md:px-8 md:pl-72">{children}</main>
    </div>
  )
}
