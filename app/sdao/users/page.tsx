'use client'

const users = [
  { name: 'Juan Dela Cruz', email: 'juan.delacruz@university.edu', org: 'Computer Society', role: 'Organization Officer', status: 'Active' },
  { name: 'Ana Reyes', email: 'ana.reyes@university.edu', org: 'JPCS', role: 'Organization Officer', status: 'Active' },
  { name: 'Mark Villanueva', email: 'mark.v@university.edu', org: 'Red Cross Youth', role: 'Organization Officer', status: 'Active' },
  { name: 'Liza Tan', email: 'liza.tan@university.edu', org: 'Entrepreneurship Club', role: 'Organization Officer', status: 'Inactive' },
  { name: 'SDAO Staff', email: 'sdao@university.edu', org: 'SDAO', role: 'Staff', status: 'Active' },
]

export default function UsersPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold text-foreground">Users</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Accounts with access to the OrgFlow system.
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Organization</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.email} className="transition hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-semibold text-primary">
                        {u.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{u.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {u.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{u.org}</td>
                  <td className="px-5 py-4 text-muted-foreground">{u.role}</td>
                  <td className="px-5 py-4">
                    <span
                      className={
                        u.status === 'Active'
                          ? 'inline-flex rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success'
                          : 'inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground'
                      }
                    >
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
