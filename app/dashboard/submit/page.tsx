'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CircleCheckBig, Upload } from 'lucide-react'
import { useStore } from '@/lib/store'

export default function SubmitProposalPage() {
  const router = useRouter()
  const { addProposal } = useStore()

  const [eventTitle, setEventTitle] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [venue, setVenue] = useState('')
  const [description, setDescription] = useState('')
  const [proposalDoc, setProposalDoc] = useState<string>('')
  const [supportingDocs, setSupportingDocs] = useState<string[]>([])
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null)

  const proposalInput = useRef<HTMLInputElement>(null)
  const supportingInput = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const id = addProposal({
      eventTitle,
      eventDate,
      venue,
      description,
      proposalDoc: proposalDoc || 'Proposal.pdf',
      supportingDocs,
    })
    setSubmitted({ id })
  }

  if (submitted) {
    return (
      <div className="mx-auto grid max-w-lg place-items-center py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <CircleCheckBig className="size-8" />
        </span>
        <h1 className="mt-6 text-2xl font-bold text-foreground">
          Proposal Submitted!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your proposal has been submitted successfully and is now pending
          review by SDAO staff. Reference ID:{' '}
          <span className="font-semibold text-foreground">{submitted.id}</span>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => router.push(`/dashboard/my-proposals?id=${submitted.id}`)}
            className="h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Track Proposal
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="h-11 rounded-lg border border-input bg-background px-5 text-sm font-medium transition hover:bg-muted"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-foreground">Submit New Proposal</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill out the form below to submit a new proposal.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <Field label="Event Title" required>
          <input
            required
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            placeholder="Enter event title"
            className={inputClass}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Event Date" required>
            <input
              required
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Venue" required>
            <input
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Enter venue"
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Description / Objectives" required>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the event, its objectives and goals..."
            rows={4}
            className={`${inputClass} h-auto resize-y py-2.5`}
          />
        </Field>

        <FileField
          label="Upload Proposal Document (PDF)"
          buttonText="Choose File"
          placeholder={proposalDoc || 'No file chosen'}
          inputRef={proposalInput}
          accept=".pdf"
          onPick={(files) => setProposalDoc(files[0] ?? '')}
        />

        <FileField
          label="Upload Supporting Documents (PDF, DOCX, JPG, PNG)"
          buttonText="Choose Files"
          placeholder={
            supportingDocs.length
              ? `${supportingDocs.length} file(s) chosen`
              : 'No files chosen'
          }
          inputRef={supportingInput}
          multiple
          accept=".pdf,.docx,.jpg,.jpeg,.png"
          onPick={(files) => setSupportingDocs(files)}
        />

        {supportingDocs.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {supportingDocs.map((d) => (
              <li
                key={d}
                className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-primary"
              >
                {d}
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-end gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => router.push('/dashboard/my-proposals')}
            className="h-11 rounded-lg border border-primary/40 bg-background px-5 text-sm font-semibold text-primary transition hover:bg-secondary"
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 active:translate-y-px"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  )
}

const inputClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30'

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
    </label>
  )
}

function FileField({
  label,
  buttonText,
  placeholder,
  inputRef,
  multiple,
  accept,
  onPick,
}: {
  label: string
  buttonText: string
  placeholder: string
  inputRef: React.RefObject<HTMLInputElement | null>
  multiple?: boolean
  accept?: string
  onPick: (files: string[]) => void
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </span>
      <div className="flex items-center gap-3 rounded-lg border border-input bg-background p-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm font-medium text-foreground transition hover:bg-secondary hover:text-primary"
        >
          <Upload className="size-4" />
          {buttonText}
        </button>
        <span className="truncate text-sm text-muted-foreground">
          {placeholder}
        </span>
      </div>
      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const names = Array.from(e.target.files ?? []).map((f) => f.name)
          onPick(names)
        }}
      />
    </div>
  )
}
