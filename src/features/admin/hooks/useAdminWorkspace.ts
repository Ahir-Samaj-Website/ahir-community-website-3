import { useState } from 'react'
import { initialAnnouncements, initialAudit, initialEvents, initialMembers, initialRegistrations, previewAdmin } from '../data/adminData'
import type { Announcement, EventStatus, ReviewStatus } from '../types'

function nowLabel() {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date())
}

export function useAdminWorkspace() {
  const [registrations, setRegistrations] = useState(initialRegistrations)
  const [members, setMembers] = useState(initialMembers)
  const [events, setEvents] = useState(initialEvents)
  const [announcements, setAnnouncements] = useState(initialAnnouncements)
  const [audit, setAudit] = useState(initialAudit)

  const addAudit = (action: string, entity: string) => {
    setAudit(entries => [{ id: Date.now(), actor: previewAdmin.name, action, entity, timestamp: nowLabel() }, ...entries])
  }

  const reviewRegistration = (id: number, status: ReviewStatus) => {
    const request = registrations.find(item => item.id === id)
    setRegistrations(items => items.map(item => item.id === id ? { ...item, status } : item))
    if (request) addAudit(`${status === 'approved' ? 'Approved' : status === 'rejected' ? 'Rejected' : 'Requested changes for'} registration`, request.name)
  }

  const toggleMemberStatus = (id: number) => {
    const member = members.find(item => item.id === id)
    if (!member) return
    const status = member.status === 'active' ? 'suspended' : 'active'
    setMembers(items => items.map(item => item.id === id ? { ...item, status } : item))
    addAudit(status === 'suspended' ? 'Suspended member' : 'Restored member', member.name)
  }

  const toggleMemberVerification = (id: number) => {
    const member = members.find(item => item.id === id)
    if (!member) return
    setMembers(items => items.map(item => item.id === id ? { ...item, verified: !item.verified } : item))
    addAudit(member.verified ? 'Removed verification' : 'Verified member', member.name)
  }

  const changeEventStatus = (id: number, status: EventStatus) => {
    const event = events.find(item => item.id === id)
    setEvents(items => items.map(item => item.id === id ? { ...item, status } : item))
    if (event) addAudit(`${status === 'published' ? 'Published' : status === 'cancelled' ? 'Cancelled' : 'Moved event to draft'}`, event.title)
  }

  const createAnnouncement = (title: string, audience: string) => {
    const announcement: Announcement = { id: Date.now(), title, audience, publishedAt: nowLabel(), status: 'published' }
    setAnnouncements(items => [announcement, ...items])
    addAudit('Published announcement', title)
  }

  const toggleAnnouncement = (id: number) => {
    const announcement = announcements.find(item => item.id === id)
    if (!announcement) return
    const status = announcement.status === 'published' ? 'draft' : 'published'
    setAnnouncements(items => items.map(item => item.id === id ? { ...item, status, publishedAt: status === 'published' ? nowLabel() : 'Not published' } : item))
    addAudit(status === 'published' ? 'Published announcement' : 'Unpublished announcement', announcement.title)
  }

  return { registrations, members, events, announcements, audit, reviewRegistration, toggleMemberStatus, toggleMemberVerification, changeEventStatus, createAnnouncement, toggleAnnouncement }
}
