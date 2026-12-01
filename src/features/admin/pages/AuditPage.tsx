import { FileClock } from 'lucide-react'
import type { AuditEntry } from '../types'

export function AuditPage({ items }: { items: AuditEntry[] }) {
  return <><div className="admin-page-heading"><div><p className="eyebrow"><span /> Accountability</p><h1>Audit history</h1><p>Administrative changes are recorded for community safety and review.</p></div></div><section className="admin-panel admin-audit-page"><div className="admin-activity-list">{items.map(item => <article key={item.id}><span><FileClock /></span><div><strong>{item.action}</strong><p>{item.entity}</p><small>{item.actor} · {item.timestamp}</small></div></article>)}</div></section></>
}