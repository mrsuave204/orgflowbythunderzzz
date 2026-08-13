export type ProposalStatus =
  | 'pending'
  | 'under_review'
  | 'revision'
  | 'approved'
  | 'rejected'

export type ProposalDoc = {
  name: string
  kind: 'pdf' | 'xlsx' | 'docx' | 'image'
  size: string
}

export type ProposalStep = {
  label: string
  at?: string
  message?: string
}

export type Proposal = {
  id: string
  organization: string
  eventTitle: string
  eventDate: string
  venue: string
  description: string
  dateSubmitted: string
  status: ProposalStatus
  type: string
  documents: ProposalDoc[]
  remarks?: string
}

export type AppNotification = {
  id: string
  title: string
  message: string
  at: string
  read: boolean
  tone: ProposalStatus | 'info'
}

export const STATUS_META: Record<
  ProposalStatus,
  { label: string; tone: 'success' | 'warning' | 'info' | 'danger' | 'muted' }
> = {
  pending: { label: 'Pending', tone: 'warning' },
  under_review: { label: 'Under Review', tone: 'warning' },
  revision: { label: 'Revision Required', tone: 'info' },
  approved: { label: 'Approved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'danger' },
}
