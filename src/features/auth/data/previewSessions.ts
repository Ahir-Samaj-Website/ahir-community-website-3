import type { MemberSession } from '../types'

export const approvedMemberPreview: MemberSession = {
  id: 'preview-approved-member',
  name: 'Yash Ahir',
  email: 'yash.ahir@example.com',
  role: 'member',
}

export const pendingMemberPreview: MemberSession = {
  id: 'preview-pending-member',
  name: 'New Member',
  email: 'new.member@example.com',
  role: 'pending',
}
