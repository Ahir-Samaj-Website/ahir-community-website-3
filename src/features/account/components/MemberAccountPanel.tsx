import { ArrowRight, Check, Clock3, LogOut, ShieldCheck, UserRound } from 'lucide-react'
import type { MemberSession } from '../../auth/types'

type MemberAccountPanelProps = {
  session: MemberSession
  onLogout: () => void
  onClose: () => void
}

export function MemberAccountPanel({ session, onLogout, onClose }: MemberAccountPanelProps) {
  const pending = session.role === 'pending'
  return (
    <div className="member-account-panel">
      <div className="member-account-heading"><span>{session.name.split(' ').map(part => part[0]).join('').slice(0, 2)}</span><div><p className="eyebrow">Member account</p><h2>{session.name}</h2><small>{session.email}</small></div></div>
      {pending ? (
        <>
          <div className="member-review-status"><Clock3 /><div><strong>Membership review in progress</strong><p>An administrator will verify your Vadodara Ahir Samaj membership before directory access is enabled.</p></div></div>
          <div className="member-completion"><div><strong>Profile completion</strong><span>75%</span></div><i><b /></i></div>
          <div className="member-checklist"><span><Check /> Email verified</span><span><Check /> Basic profile submitted</span><span><Clock3 /> Community verification pending</span><span><Clock3 /> Directory access pending</span></div>
          <button className="button button-solid full-width" onClick={onClose}>Continue profile setup <ArrowRight /></button>
        </>
      ) : (
        <>
          <div className="member-approved-status"><ShieldCheck /><div><strong>Approved Vadodara member</strong><p>Your account can access the private directory and family features.</p></div></div>
          <div className="member-account-links"><a href="#directory" onClick={onClose}><UserRound /> Search member directory <ArrowRight /></a><button onClick={onClose}><ShieldCheck /> Update privacy choices <ArrowRight /></button></div>
        </>
      )}
      <button className="member-signout" onClick={onLogout}><LogOut /> Sign out of this preview</button>
    </div>
  )
}