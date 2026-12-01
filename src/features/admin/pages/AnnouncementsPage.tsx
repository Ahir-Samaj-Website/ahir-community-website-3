import { Megaphone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { StatusBadge } from '../components/StatusBadge'
import type { Announcement } from '../types'
import { StyledSelect } from '../../../shared/components/StyledSelect'

export function AnnouncementsPage({ items, onCreate, onToggle }: { items: Announcement[], onCreate: (title: string, audience: string) => void, onToggle: (id: number) => void }) {
  const [title, setTitle] = useState('')
  const [audience, setAudience] = useState('All approved members')
  const submit = (event: FormEvent) => { event.preventDefault(); if (!title.trim()) return; onCreate(title.trim(), audience); setTitle('') }
  return <><div className="admin-page-heading"><div><p className="eyebrow"><span /> Community updates</p><h1>Announcements</h1><p>Publish important updates to approved Vadodara members.</p></div></div><div className="admin-dashboard-grid admin-announcement-layout"><form className="admin-panel admin-announcement-form" onSubmit={submit}><div className="admin-panel-heading"><div><p className="eyebrow">New message</p><h2>Create announcement</h2></div><Megaphone /></div><label>Announcement title<textarea value={title} onChange={event => setTitle(event.target.value)} placeholder="What should the community know?" /></label><label>Audience<StyledSelect value={audience} onValueChange={setAudience} ariaLabel="Announcement audience"><option>All approved members</option><option>Gotri and nearby areas</option><option>Event volunteers</option><option>Administrators only</option></StyledSelect></label><button className="button button-solid" type="submit"><Send /> Publish announcement</button></form><section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">Message history</p><h2>Recent announcements</h2></div></div><div className="admin-announcement-list">{items.map(item => <article key={item.id}><div><strong>{item.title}</strong><small>{item.audience} · {item.publishedAt}</small></div><StatusBadge status={item.status} /><button onClick={() => onToggle(item.id)}>{item.status === 'published' ? 'Unpublish' : 'Publish'}</button></article>)}</div></section></div></>
}
