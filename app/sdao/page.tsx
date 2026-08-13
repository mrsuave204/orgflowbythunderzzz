'use client'

import Link from 'next/link'
import { Clock, Inbox, CircleCheckBig, RotateCcw, CircleX } from 'lucide-react'
import { useStore } from '@/lib/store'
import { StatCard } from '@/components/stat-card'
import { StatusBadge } from '@/components/status-badge'
import type { ProposalStatus } from '@/lib/types'

export default function SdaoDashboardPage() {
  const { proposals } = useStore()
  const count = (s: ProposalStatus) =>
    proposals.filter((p) => p.status === s).length

  const queue = proposals
    .filter((p) => p.status === 'pending' || p.status === 'under_review')
    .slice(0, 5)

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground">SDAO Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Overview of proposal submissions across all organizations.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Awaiting Review"
          value={count('pending')}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Under Review"
          value={count('under_review')}
          icon={Inbox}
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
          label="For Revision"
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
            Review Queue
          </h2>
          <Link
            href="/sdao/pending"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-border bg-muted/50 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3">Organization</th>
                <th className="px-5 py-3">Event Title</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {queue.map((p) => (
                <tr key={p.id} className="transition hover:bg-muted/40">
                  <td className="px-5 py-4 font-medium text-foreground">
                    {p.organization}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {p.eventTitle}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/sdao/review/${p.id}`}
                      className="inline-flex h-8 items-center rounded-md border border-primary/40 px-3 text-xs font-semibold text-primary transition hover:bg-secondary"
                    >
                      Review
                    </Link>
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
