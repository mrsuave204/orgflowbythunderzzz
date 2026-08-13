'use client'

import { useStore } from '@/lib/store'
import { SdaoProposalTable } from '@/components/sdao-proposal-table'

export default function AllProposalsPage() {
  const { proposals } = useStore()

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground">All Proposals</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Every proposal submitted across all organizations.
      </p>
      <div className="mt-6">
        <SdaoProposalTable proposals={proposals} showStatus />
      </div>
    </div>
  )
}
