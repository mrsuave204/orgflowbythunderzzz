'use client'

import { Bell, CheckCheck } from 'lucide-react'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const toneDot: Record<string, string> = {
  approved: 'bg-success',
  under_review: 'bg-warning',
  pending: 'bg-warning',
  revision: 'bg-info',
  rejected: 'bg-danger',
  info: 'bg-primary',
}

export default function NotificationsPage() {
  const { notifications, markAllNotificationsRead } = useStore()

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Updates about your proposals and reviews.
          </p>
        </div>
        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="flex items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
        >
          <CheckCheck className="size-4" />
          Mark all as read
        </button>
      </div>

      <ul className="mt-6 space-y-3">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={cn(
              'flex gap-3 rounded-xl border border-border bg-card p-4 shadow-sm',
              !n.read && 'border-l-4 border-l-primary',
            )}
          >
            <span
              className={cn(
                'mt-2 size-2.5 shrink-0 rounded-full',
                toneDot[n.tone] ?? 'bg-primary',
              )}
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-foreground">{n.title}</p>
                <span className="text-xs text-muted-foreground">{n.at}</span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {n.message}
              </p>
            </div>
          </li>
        ))}
        {notifications.length === 0 && (
          <li className="grid place-items-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
            <Bell className="size-8 text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">
              You&apos;re all caught up.
            </p>
          </li>
        )}
      </ul>
    </div>
  )
}
