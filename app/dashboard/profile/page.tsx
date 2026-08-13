'use client'

import { useState } from 'react'
import { Building2, Check } from 'lucide-react'

const inputClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30'

export default function ProfilePage() {
  const [saved, setSaved] = useState(false)

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-foreground">
        Organization Profile
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage your organization&apos;s details and contact information.
      </p>

      <div className="mt-6 flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
        <span className="grid size-16 place-items-center rounded-xl bg-secondary text-primary">
          <Building2 className="size-8" />
        </span>
        <div>
          <p className="text-lg font-semibold text-foreground">
            Computer Society
          </p>
          <p className="text-sm text-muted-foreground">
            College of Information Technology · Est. 2012
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          setSaved(true)
          setTimeout(() => setSaved(false), 2000)
        }}
        className="mt-6 space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Organization Name">
            <input defaultValue="Computer Society" className={inputClass} />
          </Field>
          <Field label="Acronym">
            <input defaultValue="CS" className={inputClass} />
          </Field>
          <Field label="Adviser">
            <input defaultValue="Prof. Maria Santos" className={inputClass} />
          </Field>
          <Field label="Contact Number">
            <input defaultValue="+63 917 000 0000" className={inputClass} />
          </Field>
          <Field label="Official Email">
            <input
              defaultValue="compsoc@university.edu"
              className={inputClass}
            />
          </Field>
          <Field label="President">
            <input defaultValue="Juan Dela Cruz" className={inputClass} />
          </Field>
        </div>
        <Field label="About the Organization">
          <textarea
            rows={4}
            defaultValue="The Computer Society is the premier technology organization of the university, dedicated to advancing student skills in software development, competitive programming, and technology advocacy."
            className={`${inputClass} h-auto resize-y py-2.5`}
          />
        </Field>

        <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
          {saved && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-success">
              <Check className="size-4" /> Changes saved
            </span>
          )}
          <button
            type="submit"
            className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}
