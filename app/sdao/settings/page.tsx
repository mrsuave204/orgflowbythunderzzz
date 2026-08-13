'use client'

import { useState } from 'react'
import { Settings, Bell, Shield, SlidersHorizontal } from 'lucide-react'

function Toggle({
  label,
  description,
  defaultOn = false,
}: {
  label: string
  description: string
  defaultOn?: boolean
}) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          on ? 'bg-primary' : 'bg-muted-foreground/30'
        }`}
      >
        <span
          className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${
            on ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary">
          <Settings className="size-5" />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage review workflow and account preferences.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <Bell className="size-4 text-primary" />
            <h2 className="font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="divide-y divide-border">
            <Toggle
              label="New submission alerts"
              description="Email me when an organization submits a new proposal."
              defaultOn
            />
            <Toggle
              label="Daily digest"
              description="Receive a summary of pending proposals every morning."
            />
            <Toggle
              label="Revision reminders"
              description="Notify me when a requested revision is resubmitted."
              defaultOn
            />
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-primary" />
            <h2 className="font-semibold text-foreground">Review workflow</h2>
          </div>
          <div className="divide-y divide-border">
            <Toggle
              label="Require two-step approval"
              description="A second staff member must confirm approvals."
            />
            <Toggle
              label="Auto-archive rejected proposals"
              description="Move rejected proposals to the archive after 30 days."
              defaultOn
            />
            <Toggle
              label="Allow resubmission after rejection"
              description="Let organizations resubmit a rejected proposal once."
              defaultOn
            />
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <Shield className="size-4 text-primary" />
            <h2 className="font-semibold text-foreground">Security</h2>
          </div>
          <div className="divide-y divide-border">
            <Toggle
              label="Two-factor authentication"
              description="Add an extra layer of security to your account."
              defaultOn
            />
            <Toggle
              label="Session timeout"
              description="Automatically sign out after 30 minutes of inactivity."
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-brand-strong"
            >
              Save changes
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
