'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { Proposal } from '@/lib/types'
import { StatusBadge } from './status-badge'

const PAGE_SIZE = 5

export function SdaoProposalTable({
  proposals,
  showStatus = false,
}: {
  proposals: Proposal[]
  showStatus?: boolean
}) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All Types')
  const [page, setPage] = useState(1)

  const types = useMemo(
    () => ['All Types', ...Array.from(new Set(proposals.map((p) => p.type)))],
    [proposals],
  )

  const filtered = useMemo(() => {
    return proposals.filter((p) => {
      const matchesQuery =
        !query ||
        p.eventTitle.toLowerCase().includes(query.toLowerCase()) ||
        p.organization.toLowerCase().includes(query.toLowerCase())
      const matchesType = type === 'All Types' || p.type === type
      return matchesQuery && matchesType
    })
  }, [proposals, query, type])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const start = (current - 1) * PAGE_SIZE
  const rows = filtered.slice(start, start + PAGE_SIZE)

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Search proposals..."
            className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value)
            setPage(1)
          }}
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        >
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3">Organization</th>
              <th className="px-5 py-3">Event Title</th>
              <th className="px-5 py-3">Date Submitted</th>
              {showStatus && <th className="px-5 py-3">Status</th>}
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((p) => (
              <tr key={p.id} className="transition hover:bg-muted/40">
                <td className="px-5 py-4 font-medium text-foreground">
                  {p.organization}
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {p.eventTitle}
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {p.dateSubmitted}
                </td>
                {showStatus && (
                  <td className="px-5 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                )}
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/sdao/review/${p.id}`}
                    className="inline-flex h-8 items-center rounded-md border border-primary/40 px-3.5 text-xs font-semibold text-primary transition hover:bg-secondary"
                  >
                    Review
                  </Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={showStatus ? 5 : 4}
                  className="px-5 py-12 text-center text-sm text-muted-foreground"
                >
                  No proposals match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-5 py-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          {filtered.length === 0
            ? 'Showing 0 entries'
            : `Showing ${start + 1} to ${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} entries`}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={current === 1}
            className="grid size-8 place-items-center rounded-md border border-input text-muted-foreground transition hover:bg-muted disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={
                n === current
                  ? 'grid size-8 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground'
                  : 'grid size-8 place-items-center rounded-md border border-input text-sm text-muted-foreground transition hover:bg-muted'
              }
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={current === totalPages}
            className="grid size-8 place-items-center rounded-md border border-input text-muted-foreground transition hover:bg-muted disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
