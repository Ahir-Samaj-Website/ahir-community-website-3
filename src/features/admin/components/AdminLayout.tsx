import type { ReactNode } from 'react'
import { Bell, CalendarDays, ChevronRight, ClipboardCheck, FileClock, Images, LayoutDashboard, LogOut, MapPinned, Megaphone, ShieldCheck, Users } from 'lucide-react'
import type { AdminUser, AdminView } from '../types'

const navigation: { id: AdminView, label: string, icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'registrations', label: 'Registrations', icon: ClipboardCheck },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'access', label: 'Access & areas', icon: MapPinned },
  { id: 'audit', label: 'Audit history', icon: FileClock },
]

type AdminLayoutProps = {
  user: AdminUser
  activeView: AdminView
  onChangeView: (view: AdminView) => void
  onLogout: () => void
  children: ReactNode
}

export function AdminLayout({ user, activeView, onChangeView, onLogout, children }: AdminLayoutProps) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/"><span className="admin-brand-image"><img src="/images/ahir-samaj-vadodara-logo.png" alt="" /></span><div><strong>Vadodara Ahir</strong><small>Community administration</small></div></a>
        <nav className="admin-nav" aria-label="Admin navigation">
          {navigation.map(item => <button key={item.id} className={activeView === item.id ? 'active' : ''} onClick={() => onChangeView(item.id)}><item.icon size={18} /><span>{item.label}</span>{activeView === item.id && <ChevronRight className="admin-nav-arrow" size={15} />}</button>)}
        </nav>
        <div className="admin-security"><ShieldCheck size={19} /><div><strong>Protected workspace</strong><small>Database permissions will be enforced by Supabase RLS.</small></div></div>
        <button className="admin-logout" onClick={onLogout}><LogOut size={17} /> Sign out</button>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div><small>Vadodara chapter</small><strong>Administration</strong></div>
          <div className="admin-top-actions"><span className="admin-preview-pill">Preview data</span><button aria-label="Notifications"><Bell size={18} /></button><div className="admin-user"><span>{user.name.split(' ').map(part => part[0]).join('')}</span><div><strong>{user.name}</strong><small>{user.role}</small></div></div></div>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  )
}

