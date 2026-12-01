import { useState } from 'react'
import { AdminLayout } from './components/AdminLayout'
import { previewAdmin } from './data/adminData'
import { useAdminWorkspace } from './hooks/useAdminWorkspace'
import { AccessPage } from './pages/AccessPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { AnnouncementsPage } from './pages/AnnouncementsPage'
import { AuditPage } from './pages/AuditPage'
import { DashboardPage } from './pages/DashboardPage'
import { EventsPage } from './pages/EventsPage'
import { GalleryAdminPage } from './pages/GalleryAdminPage'
import { MembersPage } from './pages/MembersPage'
import { RegistrationsPage } from './pages/RegistrationsPage'
import type { AdminView } from './types'
import './admin.css'

export default function AdminApp() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem('ahir-admin-preview') === 'active')
  const [activeView, setActiveView] = useState<AdminView>('dashboard')
  const workspace = useAdminWorkspace()

  if (!authenticated) return <AdminLoginPage onLogin={() => { sessionStorage.setItem('ahir-admin-preview', 'active'); setAuthenticated(true) }} />

  const content = {
    dashboard: <DashboardPage registrations={workspace.registrations} members={workspace.members} events={workspace.events} audit={workspace.audit} onNavigate={setActiveView} />,
    registrations: <RegistrationsPage items={workspace.registrations} onReview={workspace.reviewRegistration} />,
    members: <MembersPage items={workspace.members} onToggleStatus={workspace.toggleMemberStatus} onToggleVerification={workspace.toggleMemberVerification} />,
    events: <EventsPage items={workspace.events} onChangeStatus={workspace.changeEventStatus} />,
    gallery: <GalleryAdminPage />,
    announcements: <AnnouncementsPage items={workspace.announcements} onCreate={workspace.createAnnouncement} onToggle={workspace.toggleAnnouncement} />,
    access: <AccessPage />,
    audit: <AuditPage items={workspace.audit} />,
  }[activeView]

  return <AdminLayout user={previewAdmin} activeView={activeView} onChangeView={setActiveView} onLogout={() => { sessionStorage.removeItem('ahir-admin-preview'); setAuthenticated(false) }}>{content}</AdminLayout>
}

