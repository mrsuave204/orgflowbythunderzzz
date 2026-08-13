'use client'

import { useEffect, useRef } from 'react'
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

export function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const { notifications, markAllNotificationsRead } = useStore()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute right-0 top-12 z-50 w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <Bell className="size-4 text-primary" />
          Notifications
        </span>
        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          <CheckCheck className="size-3.5" />
          Mark all read
        </button>
      </div>
      <ul className="max-h-80 divide-y divide-border overflow-y-auto">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={cn(
              'flex gap-3 px-4 py-3',
              !n.read && 'bg-secondary/40',
            )}
          >
            <span
              className={cn(
                'mt-1.5 size-2 shrink-0 rounded-full',
                toneDot[n.tone] ?? 'bg-primary',
              )}
              aria-hidden
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{n.title}</p>
              <p className="text-sm text-muted-foreground">{n.message}</p>
              <p className="mt-0.5 text-xs text-muted-foreground/70">{n.at}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
