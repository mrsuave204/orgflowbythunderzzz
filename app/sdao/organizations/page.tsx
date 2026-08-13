'use client'

import { useMemo } from 'react'
import { Building2 } from 'lucide-react'
import { useStore } from '@/lib/store'

const advisers: Record<string, string> = {
  'Computer Society': 'Prof. Maria Santos',
  JPCS: 'Prof. Ramon Reyes',
  'Red Cross Youth': 'Ms. Andrea Lim',
  'Entrepreneurship Club': 'Dr. Paolo Garcia',
  'Science Club': 'Prof. Elena Cruz',
}

export default function OrganizationsPage() {
  const { proposals } = useStore()

  const orgs = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of proposals)
      map.set(p.organization, (map.get(p.organization) ?? 0) + 1)
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [proposals])

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold text-foreground">Organizations</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Registered student organizations and their activity.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {orgs.map(([org, count]) => (
          <div
            key={org}
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary">
              <Building2 className="size-5" />
            </span>
            <p className="mt-3 font-semibold text-foreground">{org}</p>
            <p className="text-sm text-muted-foreground">
              Adviser: {advisers[org] ?? 'To be assigned'}
            </p>
            <p className="mt-3 inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {count} proposal{count === 1 ? '' : 's'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
