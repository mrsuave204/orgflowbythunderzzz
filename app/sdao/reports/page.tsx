'use client'

import { useMemo } from 'react'
import { useStore } from '@/lib/store'
import { STATUS_META, type ProposalStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const barTone: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  info: 'bg-info',
  danger: 'bg-danger',
  muted: 'bg-muted-foreground',
}

export default function ReportsPage() {
  const { proposals } = useStore()

  const byStatus = useMemo(() => {
    const statuses: ProposalStatus[] = [
      'pending',
      'under_review',
      'revision',
      'approved',
      'rejected',
    ]
    const max = Math.max(
      1,
      ...statuses.map((s) => proposals.filter((p) => p.status === s).length),
    )
    return statuses.map((s) => ({
      status: s,
      count: proposals.filter((p) => p.status === s).length,
      pct: (proposals.filter((p) => p.status === s).length / max) * 100,
    }))
  }, [proposals])

  const byOrg = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of proposals) map.set(p.organization, (map.get(p.organization) ?? 0) + 1)
    const max = Math.max(1, ...map.values())
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([org, count]) => ({ org, count, pct: (count / max) * 100 }))
  }, [proposals])

  const approvalRate = Math.round(
    (proposals.filter((p) => p.status === 'approved').length /
      Math.max(1, proposals.length)) *
      100,
  )

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold text-foreground">Reports</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Insights into proposal submissions and outcomes.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Kpi label="Total Proposals" value={proposals.length} />
        <Kpi label="Approval Rate" value={`${approvalRate}%`} />
        <Kpi
          label="Organizations"
          value={new Set(proposals.map((p) => p.organization)).size}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-base font-semibold text-foreground">
            Proposals by Status
          </h2>
          <ul className="mt-5 space-y-4">
            {byStatus.map((row) => (
              <li key={row.status}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {STATUS_META[row.status].label}
                  </span>
                  <span className="font-semibold text-foreground">
                    {row.count}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      'h-full rounded-full',
                      barTone[STATUS_META[row.status].tone],
                    )}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-base font-semibold text-foreground">
            Proposals by Organization
          </h2>
          <ul className="mt-5 space-y-4">
            {byOrg.map((row) => (
              <li key={row.org}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{row.org}</span>
                  <span className="font-semibold text-foreground">
                    {row.count}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function Kpi({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold text-foreground">{value}</p>
    </div>
  )
}
