import { ArrowRight, CalendarDays, ClipboardCheck, ShieldAlert, Users } from 'lucide-react'
import { StatusBadge } from '../components/StatusBadge'
import type { AdminView, AuditEntry, ManagedEvent, ManagedMember, RegistrationRequest } from '../types'

type DashboardProps = {
  registrations: RegistrationRequest[]
  members: ManagedMember[]
  events: ManagedEvent[]
  audit: AuditEntry[]
  onNavigate: (view: AdminView) => void
}

export function DashboardPage({ registrations, members, events, audit, onNavigate }: DashboardProps) {
  const pendingRegistrations = registrations.filter(item => item.status === 'pending').length
  const activeMembers = members.filter(item => item.status === 'active').length
  const upcomingEvents = events.filter(item => item.status === 'published').length

  return (
    <>
      <div className="admin-page-heading"><div><p className="eyebrow"><span /> Community overview</p><h1>Good morning, Dilip.</h1><p>Here is what needs attention across the Vadodara community.</p></div><span className="admin-date">20 November 2026</span></div>
      <div className="admin-stat-grid">
        <button onClick={() => onNavigate('registrations')}><span className="admin-stat-icon coral"><ClipboardCheck /></span><div><strong>{pendingRegistrations}</strong><small>Pending registrations</small></div><ArrowRight /></button>
        <button onClick={() => onNavigate('members')}><span className="admin-stat-icon green"><Users /></span><div><strong>{activeMembers}</strong><small>Active members</small></div><ArrowRight /></button>
        <button onClick={() => onNavigate('events')}><span className="admin-stat-icon blue"><CalendarDays /></span><div><strong>{upcomingEvents}</strong><small>Published events</small></div><ArrowRight /></button>
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-panel admin-attention-panel"><div className="admin-panel-heading"><div><p className="eyebrow">Needs attention</p><h2>Registration queue</h2></div><button onClick={() => onNavigate('registrations')}>View all <ArrowRight size={15} /></button></div>{registrations.filter(item => item.status !== 'approved' && item.status !== 'rejected').slice(0, 3).map(item => <article className="admin-person-row" key={item.id}><span className="admin-avatar">{item.initials}</span><div><strong>{item.name}</strong><small>{item.profession} · {item.area}</small></div><StatusBadge status={item.status} /></article>)}</section>
        <section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">Recent activity</p><h2>Audit history</h2></div><button onClick={() => onNavigate('audit')}>View all <ArrowRight size={15} /></button></div><div className="admin-activity-list">{audit.slice(0, 4).map(item => <article key={item.id}><span><ShieldAlert size={16} /></span><div><strong>{item.action}</strong><p>{item.entity}</p><small>{item.actor} · {item.timestamp}</small></div></article>)}</div></section>
      </div>
    </>
  )
}
