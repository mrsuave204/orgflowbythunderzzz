'use client'

import Link from 'next/link'
import { Clock, Eye, CircleCheckBig, RotateCcw, CircleX } from 'lucide-react'
import { useStore } from '@/lib/store'
import { StatCard } from '@/components/stat-card'
import { StatusBadge } from '@/components/status-badge'
import type { ProposalStatus } from '@/lib/types'

export default function DashboardPage() {
  const { proposals } = useStore()

  const count = (s: ProposalStatus) =>
    proposals.filter((p) => p.status === s).length

  const recent = [...proposals].slice(0, 4)

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground">OrgFlow Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Overview of your proposal activities.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Pending"
          value={count('pending')}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Under Review"
          value={count('under_review')}
          icon={Eye}
          tone="warning"
        />
        <StatCard
          label="Approved"
          value={count('approved')}
          icon={CircleCheckBig}
          tone="success"
          highlight
        />
        <StatCard
          label="Revision"
          value={count('revision')}
          icon={RotateCcw}
          tone="info"
        />
        <StatCard
          label="Rejected"
          value={count('rejected')}
          icon={CircleX}
          tone="danger"
        />
      </div>

      <section className="mt-8 rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between px-5 py-4">
          <h2 className="text-base font-semibold text-foreground">
            Recent Proposal Activity
          </h2>
          <Link
            href="/dashboard/my-proposals"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-border bg-muted/50 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3">Proposal Title</th>
                <th className="px-5 py-3">Date Submitted</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recent.map((p) => (
                <tr key={p.id} className="transition hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/my-proposals?id=${p.id}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {p.eventTitle}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {p.dateSubmitted}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
