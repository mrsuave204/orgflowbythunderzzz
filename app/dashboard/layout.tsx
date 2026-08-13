'use client'

import {
  LayoutDashboard,
  Send,
  FileText,
  Bell,
  Building2,
  CircleHelp,
} from 'lucide-react'
import { AppShell, type NavItem } from '@/components/app-shell'

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Submit Proposal', href: '/dashboard/submit', icon: Send },
  { label: 'My Proposals', href: '/dashboard/my-proposals', icon: FileText },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  {
    label: 'Organization Profile',
    href: '/dashboard/profile',
    icon: Building2,
  },
  { label: 'Help & Support', href: '/dashboard/help', icon: CircleHelp },
]

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppShell
      navItems={navItems}
      user={{
        name: 'Juan Dela Cruz',
        role: 'Organization Officer',
        initials: 'JD',
      }}
    >
      {children}
    </AppShell>
  )
}
