export type MemberAccessLevel = 'pending' | 'member'

export type MemberSession = {
  id: string
  name: string
  email: string
  role: MemberAccessLevel
}