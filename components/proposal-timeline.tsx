import { Check, Circle, Loader, X } from 'lucide-react'
import type { Proposal } from '@/lib/types'
import { cn } from '@/lib/utils'

type StepState = 'done' | 'active' | 'pending' | 'rejected'

type Step = {
  label: string
  state: StepState
  at?: string
  message: string
}

function buildSteps(p: Proposal): Step[] {
  const submitted: Step = {
    label: 'Submitted',
    state: 'done',
    at: `${p.dateSubmitted} · 10:30 AM`,
    message: 'Your proposal has been successfully submitted.',
  }

  const map: Record<Proposal['status'], Step[]> = {
    pending: [
      submitted,
      { label: 'Under Review', state: 'pending', message: 'Waiting to be picked up by SDAO staff.' },
      { label: 'Revision Required', state: 'pending', message: 'Pending' },
      { label: 'Approved', state: 'pending', message: 'Pending' },
      { label: 'Completed', state: 'pending', message: 'Pending' },
    ],
    under_review: [
      submitted,
      {
        label: 'Under Review',
        state: 'active',
        at: `${p.dateSubmitted} · 02:15 PM`,
        message: 'Your proposal is currently being reviewed by SDAO staff.',
      },
      { label: 'Revision Required', state: 'pending', message: 'Pending' },
      { label: 'Approved', state: 'pending', message: 'Pending' },
      { label: 'Completed', state: 'pending', message: 'Pending' },
    ],
    revision: [
      submitted,
      { label: 'Under Review', state: 'done', message: 'Reviewed by SDAO staff.' },
      {
        label: 'Revision Required',
        state: 'active',
        message: p.remarks ?? 'SDAO staff requested revisions to your proposal.',
      },
      { label: 'Approved', state: 'pending', message: 'Pending' },
      { label: 'Completed', state: 'pending', message: 'Pending' },
    ],
    approved: [
      submitted,
      { label: 'Under Review', state: 'done', message: 'Reviewed by SDAO staff.' },
      { label: 'Revision Required', state: 'done', message: 'No revisions required.' },
      {
        label: 'Approved',
        state: 'done',
        message: p.remarks ?? 'Your proposal has been approved. Congratulations!',
      },
      { label: 'Completed', state: 'active', message: 'Ready for implementation.' },
    ],
    rejected: [
      submitted,
      { label: 'Under Review', state: 'done', message: 'Reviewed by SDAO staff.' },
      { label: 'Revision Required', state: 'done', message: 'Reviewed.' },
      {
        label: 'Rejected',
        state: 'rejected',
        message: p.remarks ?? 'Your proposal was not approved.',
      },
      { label: 'Completed', state: 'pending', message: 'Pending' },
    ],
  }

  return map[p.status]
}

const stateStyles: Record<
  StepState,
  { ring: string; icon: React.ReactNode; label: string }
> = {
  done: {
    ring: 'bg-success text-success-foreground',
    icon: <Check className="size-4" />,
    label: 'text-foreground',
  },
  active: {
    ring: 'bg-warning text-warning-foreground',
    icon: <Loader className="size-4" />,
    label: 'text-foreground',
  },
  rejected: {
    ring: 'bg-danger text-danger-foreground',
    icon: <X className="size-4" />,
    label: 'text-foreground',
  },
  pending: {
    ring: 'bg-muted text-muted-foreground',
    icon: <Circle className="size-3" />,
    label: 'text-muted-foreground',
  },
}

export function ProposalTimeline({ proposal }: { proposal: Proposal }) {
  const steps = buildSteps(proposal)
  return (
    <ol className="relative">
      {steps.map((step, i) => {
        const s = stateStyles[step.state]
        const isLast = i === steps.length - 1
        return (
          <li key={step.label} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                className={cn(
                  'absolute left-[15px] top-8 h-[calc(100%-1rem)] w-0.5',
                  step.state === 'done' ? 'bg-success/40' : 'bg-border',
                )}
                aria-hidden
              />
            )}
            <span
              className={cn(
                'z-10 grid size-8 shrink-0 place-items-center rounded-full',
                s.ring,
              )}
            >
              {s.icon}
            </span>
            <div className="pt-0.5">
              <div className="flex flex-wrap items-center gap-x-2">
                <p className={cn('text-sm font-semibold', s.label)}>
                  {step.label}
                </p>
                {step.at && (
                  <span className="text-xs text-muted-foreground">
                    {step.at}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {step.message}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
