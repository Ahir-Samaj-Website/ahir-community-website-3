import { useState } from 'react'
import { approvedMemberPreview, pendingMemberPreview } from '../data/previewSessions'
import type { MemberAccessLevel, MemberSession } from '../types'

const storageKey = 'ahir-member-preview-session'

function readStoredSession(): MemberSession | null {
  try {
    const value = sessionStorage.getItem(storageKey)
    if (!value) return null
    const session = JSON.parse(value) as MemberSession
    return session.id === approvedMemberPreview.id ? approvedMemberPreview : session
  } catch {
    return null
  }
}

export function useMemberSession() {
  const [session, setSession] = useState<MemberSession | null>(readStoredSession)

  const saveSession = (value: MemberSession | null) => {
    setSession(value)
    if (value) sessionStorage.setItem(storageKey, JSON.stringify(value))
    else sessionStorage.removeItem(storageKey)
  }

  const signInPreview = (role: MemberAccessLevel) => {
    saveSession(role === 'member' ? approvedMemberPreview : pendingMemberPreview)
  }

  const startPendingReview = (name: string, email: string) => {
    saveSession({ ...pendingMemberPreview, name: name || pendingMemberPreview.name, email: email || pendingMemberPreview.email })
  }

  return { session, signInPreview, startPendingReview, signOut: () => saveSession(null) }
}
