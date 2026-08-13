'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppNotification, Proposal, ProposalStatus } from './types'

type NewProposalInput = {
  eventTitle: string
  eventDate: string
  venue: string
  description: string
  type?: string
  proposalDoc?: string
  supportingDocs?: string[]
}

type StoreValue = {
  proposals: Proposal[]
  notifications: AppNotification[]
  addProposal: (input: NewProposalInput) => string
  setStatus: (id: string, status: ProposalStatus, remarks?: string) => void
  markAllNotificationsRead: () => void
  getProposal: (id: string) => Proposal | undefined
}

const StoreContext = createContext<StoreValue | null>(null)

const initialProposals: Proposal[] = [
  {
    id: 'ORG-2026-00015',
    organization: 'Computer Society',
    eventTitle: 'Tech Symposium 2026',
    eventDate: 'August 20, 2026',
    venue: 'University AVR',
    description:
      'A one-day event that aims to gather students, professionals, and technology enthusiasts to discuss the latest trends in technology.',
    dateSubmitted: 'May 12, 2026',
    status: 'under_review',
    type: 'Seminar',
    documents: [
      { name: 'Proposal.pdf', kind: 'pdf', size: '1.2 MB' },
      { name: 'Budget.xlsx', kind: 'xlsx', size: '330 KB' },
      { name: 'Endorsement.pdf', kind: 'pdf', size: '560 KB' },
      { name: 'Program Flow.docx', kind: 'docx', size: '230 KB' },
    ],
  },
  {
    id: 'ORG-2026-00012',
    organization: 'JPCS',
    eventTitle: 'Leadership Training',
    eventDate: 'July 5, 2026',
    venue: 'Function Hall B',
    description:
      'A leadership development workshop for officers and members focused on team management and event planning.',
    dateSubmitted: 'May 10, 2026',
    status: 'approved',
    type: 'Workshop',
    documents: [
      { name: 'Proposal.pdf', kind: 'pdf', size: '980 KB' },
      { name: 'Budget.xlsx', kind: 'xlsx', size: '210 KB' },
    ],
  },
  {
    id: 'ORG-2026-00009',
    organization: 'Red Cross Youth',
    eventTitle: 'Community Outreach',
    eventDate: 'June 18, 2026',
    venue: 'Barangay Covered Court',
    description:
      'A community outreach program providing basic goods and health information to a partner community.',
    dateSubmitted: 'May 8, 2026',
    status: 'revision',
    type: 'Outreach',
    documents: [{ name: 'Proposal.pdf', kind: 'pdf', size: '740 KB' }],
    remarks:
      'Please attach the approved budget breakdown and the signed endorsement letter from your adviser.',
  },
  {
    id: 'ORG-2026-00008',
    organization: 'Red Cross Youth',
    eventTitle: 'Blood Donation Drive',
    eventDate: 'June 2, 2026',
    venue: 'University Gymnasium',
    description:
      'A blood donation drive in partnership with the local Red Cross chapter open to all students and staff.',
    dateSubmitted: 'May 10, 2026',
    status: 'pending',
    type: 'Outreach',
    documents: [
      { name: 'Proposal.pdf', kind: 'pdf', size: '1.1 MB' },
      { name: 'Endorsement.pdf', kind: 'pdf', size: '420 KB' },
    ],
  },
  {
    id: 'ORG-2026-00007',
    organization: 'Entrepreneurship Club',
    eventTitle: 'Startup Talk',
    eventDate: 'June 12, 2026',
    venue: 'Room 305',
    description:
      'A talk featuring local startup founders sharing their journey and lessons for aspiring student entrepreneurs.',
    dateSubmitted: 'May 10, 2026',
    status: 'pending',
    type: 'Seminar',
    documents: [{ name: 'Proposal.pdf', kind: 'pdf', size: '860 KB' }],
  },
  {
    id: 'ORG-2026-00005',
    organization: 'Science Club',
    eventTitle: 'Science Fair 2026',
    eventDate: 'July 22, 2026',
    venue: 'University Grounds',
    description:
      'An inter-college science fair showcasing student research projects and innovation exhibits.',
    dateSubmitted: 'May 9, 2026',
    status: 'pending',
    type: 'Competition',
    documents: [
      { name: 'Proposal.pdf', kind: 'pdf', size: '1.4 MB' },
      { name: 'Budget.xlsx', kind: 'xlsx', size: '290 KB' },
    ],
  },
  {
    id: 'ORG-2026-00003',
    organization: 'Computer Society',
    eventTitle: 'Web Dev Bootcamp',
    eventDate: 'May 2, 2026',
    venue: 'Computer Laboratory 2',
    description:
      'A hands-on bootcamp introducing members to modern web development tools and workflows.',
    dateSubmitted: 'April 28, 2026',
    status: 'approved',
    type: 'Workshop',
    documents: [{ name: 'Proposal.pdf', kind: 'pdf', size: '700 KB' }],
  },
]

const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    title: 'Proposal under review',
    message: 'Tech Symposium 2026 is now being reviewed by SDAO staff.',
    at: 'May 13, 2026 · 02:15 PM',
    read: false,
    tone: 'under_review',
  },
  {
    id: 'n2',
    title: 'Revision requested',
    message: 'Community Outreach needs a few updates before it can proceed.',
    at: 'May 9, 2026 · 09:40 AM',
    read: false,
    tone: 'revision',
  },
  {
    id: 'n3',
    title: 'Proposal approved',
    message: 'Leadership Training has been approved. Congratulations!',
    at: 'May 11, 2026 · 11:05 AM',
    read: true,
    tone: 'approved',
  },
]

export function StoreProvider({ children }: { children: ReactNode }) {
  const [proposals, setProposals] = useState<Proposal[]>(initialProposals)
  const [notifications, setNotifications] =
    useState<AppNotification[]>(initialNotifications)

  const addProposal = useCallback((input: NewProposalInput) => {
    const id = `ORG-2026-${String(Math.floor(20 + Math.random() * 79)).padStart(5, '0')}`
    const now = new Date()
    const dateSubmitted = now.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    const documents: Proposal['documents'] = []
    if (input.proposalDoc)
      documents.push({ name: input.proposalDoc, kind: 'pdf', size: '1.0 MB' })
    for (const doc of input.supportingDocs ?? []) {
      const lower = doc.toLowerCase()
      const kind = lower.endsWith('.xlsx')
        ? 'xlsx'
        : lower.endsWith('.docx')
          ? 'docx'
          : lower.endsWith('.pdf')
            ? 'pdf'
            : 'image'
      documents.push({ name: doc, kind, size: '480 KB' })
    }

    const proposal: Proposal = {
      id,
      organization: 'Computer Society',
      eventTitle: input.eventTitle || 'Untitled Proposal',
      eventDate: input.eventDate || 'TBA',
      venue: input.venue || 'TBA',
      description: input.description || '',
      dateSubmitted,
      status: 'pending',
      type: input.type || 'Seminar',
      documents,
    }
    setProposals((prev) => [proposal, ...prev])
    setNotifications((prev) => [
      {
        id: `n-${id}`,
        title: 'Proposal submitted',
        message: `${proposal.eventTitle} has been submitted successfully.`,
        at: `${dateSubmitted} · Just now`,
        read: false,
        tone: 'pending',
      },
      ...prev,
    ])
    return id
  }, [])

  const setStatus = useCallback(
    (id: string, status: ProposalStatus, remarks?: string) => {
      setProposals((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, status, remarks: remarks ?? p.remarks }
            : p,
        ),
      )
      const target = proposals.find((p) => p.id === id)
      const labelMap: Record<ProposalStatus, string> = {
        pending: 'marked as pending',
        under_review: 'is now under review',
        revision: 'needs revision',
        approved: 'has been approved',
        rejected: 'has been rejected',
      }
      setNotifications((prev) => [
        {
          id: `n-${id}-${status}-${Date.now()}`,
          title: 'Proposal status updated',
          message: `${target?.eventTitle ?? 'Your proposal'} ${labelMap[status]}.`,
          at: 'Just now',
          read: false,
          tone: status,
        },
        ...prev,
      ])
    },
    [proposals],
  )

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const getProposal = useCallback(
    (id: string) => proposals.find((p) => p.id === id),
    [proposals],
  )

  const value = useMemo<StoreValue>(
    () => ({
      proposals,
      notifications,
      addProposal,
      setStatus,
      markAllNotificationsRead,
      getProposal,
    }),
    [
      proposals,
      notifications,
      addProposal,
      setStatus,
      markAllNotificationsRead,
      getProposal,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
