import type { ComponentType } from 'react'
import { cn } from '@/lib/utils'

const tones = {
  warning: {
    icon: 'bg-warning-soft text-warning',
    ring: 'hover:border-warning/40',
  },
  success: {
    icon: 'bg-success-soft text-success',
    ring: 'hover:border-success/40',
  },
  info: { icon: 'bg-info-soft text-info', ring: 'hover:border-info/40' },
  danger: { icon: 'bg-danger-soft text-danger', ring: 'hover:border-danger/40' },
} as const

export function StatCard({
  label,
  value,
  icon: Icon,
  tone,
  highlight = false,
}: {
  label: string
  value: number
  icon: ComponentType<{ className?: string }>
  tone: keyof typeof tones
  highlight?: boolean
}) {
  const t = tones[tone]
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-sm transition',
        t.ring,
        highlight && 'ring-1 ring-success/30',
      )}
    >
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 text-3xl font-bold text-foreground">{value}</p>
      </div>
      <span className={cn('grid size-11 place-items-center rounded-lg', t.icon)}>
        <Icon className="size-5" />
      </span>
    </div>
  )
}
