'use client'

import { useState } from 'react'
import { ChevronDown, Mail, MessageSquare, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'How do I submit a new proposal?',
    a: 'Go to Submit Proposal in the sidebar, fill out the event details, attach the required documents, and click Submit. Your proposal will be sent to SDAO staff for review.',
  },
  {
    q: 'What documents are required?',
    a: 'A proposal document (PDF) is required. Supporting documents such as a budget sheet, endorsement letter, and program flow are strongly recommended to speed up approval.',
  },
  {
    q: 'What does "Revision Required" mean?',
    a: 'SDAO staff reviewed your proposal and requested changes. Open the proposal to read the remarks, edit your submission, and resubmit it.',
  },
  {
    q: 'How long does the review take?',
    a: 'Most proposals are reviewed within 3–5 working days. You will receive a notification whenever the status changes.',
  },
]

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-foreground">Help &amp; Support</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Find answers to common questions or get in touch with our team.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <ContactCard icon={Mail} label="Email" value="sdao@university.edu" />
        <ContactCard icon={Phone} label="Hotline" value="(02) 8123 4567" />
        <ContactCard
          icon={MessageSquare}
          label="Office"
          value="SDAO, 2nd Floor"
        />
      </div>

      <div className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {faqs.map((f, i) => (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open === i}
            >
              <span className="text-sm font-semibold text-foreground">
                {f.q}
              </span>
              <ChevronDown
                className={cn(
                  'size-5 shrink-0 text-muted-foreground transition',
                  open === i && 'rotate-180',
                )}
              />
            </button>
            {open === i && (
              <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ContactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <span className="grid size-9 place-items-center rounded-lg bg-secondary text-primary">
        <Icon className="size-4" />
      </span>
      <p className="mt-3 text-xs font-medium text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  )
}
