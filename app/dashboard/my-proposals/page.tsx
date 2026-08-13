'use client'

import { Suspense, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { FileText } from 'lucide-react'
import { useStore } from '@/lib/store'
import { StatusBadge } from '@/components/status-badge'
import { ProposalTimeline } from '@/components/proposal-timeline'
import { cn } from '@/lib/utils'

function MyProposals() {
  const { proposals } = useStore()
  const searchParams = useSearchParams()
  const queryId = searchParams.get('id')

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const activeId = selectedId ?? queryId ?? proposals[0]?.id ?? null
  const active = useMemo(
    () => proposals.find((p) => p.id === activeId),
    [proposals, activeId],
  )

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground">Proposal Tracking</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Track the status of your proposals in real-time.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        {/* List */}
        <aside className="rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold text-foreground">
              My Proposals
            </h2>
          </div>
          <ul className="max-h-[70vh] divide-y divide-border overflow-y-auto">
            {proposals.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={cn(
                    'flex w-full flex-col gap-1.5 px-4 py-3 text-left transition hover:bg-muted/50',
                    p.id === activeId && 'bg-secondary/50',
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-foreground">
                      {p.eventTitle}
                    </span>
                  </span>
                  <span className="text-xs text-muted-foreground">{p.id}</span>
                  <StatusBadge status={p.status} className="self-start" />
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Detail */}
        <section>
          {active ? (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                <div className="grid gap-x-10 gap-y-2 text-sm sm:grid-cols-2">
                  <Meta label="Proposal ID" value={active.id} />
                  <Meta label="Event Title" value={active.eventTitle} />
                  <Meta label="Date Submitted" value={active.dateSubmitted} />
                  <Meta label="Venue" value={active.venue} />
                </div>
                <StatusBadge status={active.status} />
              </div>

              <h3 className="mb-5 mt-6 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Status Timeline
              </h3>
              <ProposalTimeline proposal={active} />
            </div>
          ) : (
            <div className="grid place-items-center rounded-xl border border-dashed border-border bg-card py-20 text-center">
              <FileText className="size-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                Select a proposal to view its status.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  )
}

export default function MyProposalsPage() {
  return (
    <Suspense fallback={null}>
      <MyProposals />
    </Suspense>
  )
}
