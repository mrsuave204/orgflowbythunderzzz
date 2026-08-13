'use client'

import {
  LayoutDashboard,
  Inbox,
  FileText,
  ChartColumn,
  Building2,
  Users,
  Settings,
} from 'lucide-react'
import { AppShell, type NavItem } from '@/components/app-shell'

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/sdao', icon: LayoutDashboard },
  { label: 'Pending Proposals', href: '/sdao/pending', icon: Inbox },
  { label: 'All Proposals', href: '/sdao/all', icon: FileText },
  { label: 'Reports', href: '/sdao/reports', icon: ChartColumn },
  { label: 'Organizations', href: '/sdao/organizations', icon: Building2 },
  { label: 'Users', href: '/sdao/users', icon: Users },
  { label: 'Settings', href: '/sdao/settings', icon: Settings },
]

export default function SdaoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppShell
      navItems={navItems}
      user={{ name: 'SDAO Staff', role: 'Staff', initials: 'SD' }}
    >
      {children}
    </AppShell>
  )
}
