import type { AdminUser, Announcement, AuditEntry, ManagedEvent, ManagedMember, RegistrationRequest } from '../types'

export const previewAdmin: AdminUser = {
  name: 'Dilip Ahir',
  email: 'admin@vadodaraahir.org',
  role: 'Super Admin',
}

export const initialRegistrations: RegistrationRequest[] = [
  { id: 101, name: 'Harsh Gohil', initials: 'HG', area: 'Gotri', phone: '+91 98765 21010', profession: 'Chartered accountant', nativePlace: 'Amreli', submittedAt: 'Today, 10:42 AM', status: 'pending' },
  { id: 102, name: 'Riddhi Baraiya', initials: 'RB', area: 'Karelibaug', phone: '+91 98241 87220', profession: 'Physiotherapist', nativePlace: 'Bhavnagar', submittedAt: 'Yesterday, 5:18 PM', status: 'pending' },
  { id: 103, name: 'Mihir Rathod', initials: 'MR', area: 'Manjalpur', phone: '+91 99090 23184', profession: 'Business owner', nativePlace: 'Rajkot', submittedAt: '18 Nov, 2:10 PM', status: 'changes_requested' },
]

export const initialMembers: ManagedMember[] = [
  { id: 1, name: 'Rajesh Ahir', area: 'Gotri', profession: 'Business owner', verified: true, status: 'active', joinedAt: '12 Aug 2026' },
  { id: 2, name: 'Nisha Ahir', area: 'Alkapuri', profession: 'Architect', verified: true, status: 'active', joinedAt: '18 Aug 2026' },
  { id: 3, name: 'Karan Ahir', area: 'Sama', profession: 'Software engineer', verified: true, status: 'active', joinedAt: '02 Sep 2026' },
  { id: 4, name: 'Priya Ahir', area: 'Manjalpur', profession: 'Doctor', verified: true, status: 'active', joinedAt: '21 Sep 2026' },
  { id: 5, name: 'Meera Ahir', area: 'Karelibaug', profession: 'Educator', verified: true, status: 'active', joinedAt: '03 Oct 2026' },
  { id: 6, name: 'Dhruv Ahir', area: 'Waghodia Road', profession: 'Civil engineer', verified: false, status: 'active', joinedAt: '11 Nov 2026' },
]

export const initialEvents: ManagedEvent[] = [
  { id: 301, title: 'Vadodara community meet', date: '08 Dec 2026', venue: 'Community Hall, Akota', registrations: 86, status: 'published' },
  { id: 302, title: 'Career mentorship circle', date: '14 Dec 2026', venue: 'Online', registrations: 42, status: 'published' },
  { id: 303, title: 'Family heritage workshop', date: '22 Dec 2026', venue: 'Community Hall, Gotri', registrations: 28, status: 'draft' },
]

export const initialAnnouncements: Announcement[] = [
  { id: 401, title: 'Registration open for December community meet', audience: 'All approved members', publishedAt: '18 Nov 2026', status: 'published' },
  { id: 402, title: 'Volunteers needed for heritage workshop', audience: 'Gotri and nearby areas', publishedAt: 'Not published', status: 'draft' },
]

export const initialAudit: AuditEntry[] = [
  { id: 501, actor: 'Dilip Ahir', action: 'Approved member profile', entity: 'Meera Ahir', timestamp: 'Today, 9:06 AM' },
  { id: 502, actor: 'Dilip Ahir', action: 'Published event', entity: 'Career mentorship circle', timestamp: 'Yesterday, 4:34 PM' },
  { id: 503, actor: 'Membership Admin', action: 'Requested profile changes', entity: 'Mihir Rathod', timestamp: '18 Nov, 2:22 PM' },
]

