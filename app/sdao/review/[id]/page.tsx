'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  CircleCheckBig,
  Download,
  FileSpreadsheet,
  FileText,
  FileType,
  Image as ImageIcon,
  RotateCcw,
  X,
} from 'lucide-react'
import { useStore } from '@/lib/store'
import { StatusBadge } from '@/components/status-badge'
import type { ProposalDoc, ProposalStatus } from '@/lib/types'

const docIcon: Record<
  ProposalDoc['kind'],
  { icon: React.ComponentType<{ className?: string }>; tone: string }
> = {
  pdf: { icon: FileText, tone: 'bg-danger-soft text-danger' },
  xlsx: { icon: FileSpreadsheet, tone: 'bg-success-soft text-success' },
  docx: { icon: FileType, tone: 'bg-info-soft text-info' },
  image: { icon: ImageIcon, tone: 'bg-warning-soft text-warning' },
}

export default function ReviewPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const { getProposal, setStatus } = useStore()
  const proposal = getProposal(params.id)
  const [remarks, setRemarks] = useState('')
  const [error, setError] = useState('')

  if (!proposal) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <p className="text-sm text-muted-foreground">Proposal not found.</p>
        <button
          type="button"
          onClick={() => router.push('/sdao/pending')}
          className="mt-4 h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          Back to Pending Proposals
        </button>
      </div>
    )
  }

  function act(status: ProposalStatus) {
    if (
      (status === 'revision' || status === 'rejected') &&
      remarks.trim().length === 0
    ) {
      setError('Please add remarks before requesting a revision or rejecting.')
      return
    }
    setStatus(proposal!.id, status, remarks.trim() || undefined)
    router.push('/sdao/pending')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">Review Proposal</h1>
        <StatusBadge status={proposal.status} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Proposal information */}
        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Proposal Information
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            <Row label="Organization" value={proposal.organization} />
            <Row label="Event Title" value={proposal.eventTitle} />
            <Row label="Event Date" value={proposal.eventDate} />
            <Row label="Venue" value={proposal.venue} />
          </dl>
          <div className="mt-5 border-t border-border pt-4">
            <p className="text-sm font-medium text-foreground">
              Description / Objectives
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {proposal.description}
            </p>
          </div>
        </section>

        {/* Attached documents */}
        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Attached Documents
          </h2>
          <ul className="mt-4 space-y-3">
            {proposal.documents.map((doc) => {
              const meta = docIcon[doc.kind]
              const Icon = meta.icon
              return (
                <li
                  key={doc.name}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <span
                    className={`grid size-10 place-items-center rounded-lg ${meta.tone}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {doc.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {doc.kind.toUpperCase()} · {doc.size}
                    </span>
                  </span>
                  <button
                    type="button"
                    className="grid size-8 place-items-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-primary"
                    aria-label={`Download ${doc.name}`}
                  >
                    <Download className="size-4" />
                  </button>
                </li>
              )
            })}
            {proposal.documents.length === 0 && (
              <li className="rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                No documents attached.
              </li>
            )}
          </ul>
        </section>
      </div>

      {/* Review remarks */}
      <section className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">
        <label
          htmlFor="remarks"
          className="text-sm font-semibold text-foreground"
        >
          Review Remarks <span className="text-danger">*</span>
        </label>
        <textarea
          id="remarks"
          value={remarks}
          onChange={(e) => {
            setRemarks(e.target.value)
            if (error) setError('')
          }}
          rows={4}
          placeholder="Write your comments or feedback here..."
          className="mt-2 w-full resize-y rounded-lg border border-input bg-background p-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
        {error && <p className="mt-2 text-sm text-danger">{error}</p>}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => act('approved')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-success px-5 text-sm font-semibold text-success-foreground transition hover:bg-success/90"
          >
            <CircleCheckBig className="size-4" /> Approve
          </button>
          <button
            type="button"
            onClick={() => act('revision')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-warning px-5 text-sm font-semibold text-warning-foreground transition hover:bg-warning/90"
          >
            <RotateCcw className="size-4" /> Request Revision
          </button>
          <button
            type="button"
            onClick={() => act('rejected')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-danger px-5 text-sm font-semibold text-danger-foreground transition hover:bg-danger/90"
          >
            <X className="size-4" /> Reject
          </button>
          <button
            type="button"
            onClick={() => router.push('/sdao/pending')}
            className="inline-flex h-11 items-center rounded-lg border border-input bg-background px-5 text-sm font-medium text-foreground transition hover:bg-muted"
          >
            Cancel
          </button>
        </div>
      </section>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  )
}
