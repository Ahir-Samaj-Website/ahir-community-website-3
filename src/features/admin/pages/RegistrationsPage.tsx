import { Check, MessageSquareText, Search, X } from 'lucide-react'
import { useState } from 'react'
import { StatusBadge } from '../components/StatusBadge'
import type { RegistrationRequest, ReviewStatus } from '../types'

export function RegistrationsPage({ items, onReview }: { items: RegistrationRequest[], onReview: (id: number, status: ReviewStatus) => void }) {
  const [query, setQuery] = useState('')
  const filtered = items.filter(item => `${item.name} ${item.area} ${item.profession}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <><div className="admin-page-heading"><div><p className="eyebrow"><span /> Membership</p><h1>Registration requests</h1><p>Review identity and community information before profiles enter the directory.</p></div></div><div className="admin-toolbar"><label><Search /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search requests…" /></label><span>{filtered.length} requests</span></div><section className="admin-panel admin-table-wrap"><table className="admin-table"><thead><tr><th>Applicant</th><th>Contact</th><th>Community details</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(item => <tr key={item.id}><td><div className="admin-table-person"><span>{item.initials}</span><strong>{item.name}</strong></div></td><td><strong>{item.phone}</strong><small>{item.area}, Vadodara</small></td><td><strong>{item.profession}</strong><small>Native: {item.nativePlace}</small></td><td>{item.submittedAt}</td><td><StatusBadge status={item.status} /></td><td><div className="admin-row-actions"><button className="approve" onClick={() => onReview(item.id, 'approved')} title="Approve"><Check /></button><button className="changes" onClick={() => onReview(item.id, 'changes_requested')} title="Request changes"><MessageSquareText /></button><button className="reject" onClick={() => onReview(item.id, 'rejected')} title="Reject"><X /></button></div></td></tr>)}</tbody></table></section></>
  )
}