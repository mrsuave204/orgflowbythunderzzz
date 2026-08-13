'use client'

import { useStore } from '@/lib/store'
import { SdaoProposalTable } from '@/components/sdao-proposal-table'

export default function PendingProposalsPage() {
  const { proposals } = useStore()
  const pending = proposals.filter(
    (p) => p.status === 'pending' || p.status === 'under_review',
  )

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground">Pending Proposals</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        List of proposals waiting for your review.
      </p>
      <div className="mt-6">
        <SdaoProposalTable proposals={pending} />
      </div>
    </div>
  )
}
