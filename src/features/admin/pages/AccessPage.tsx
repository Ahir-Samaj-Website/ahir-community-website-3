import { MapPin, ShieldCheck, UserCog } from 'lucide-react'

const areas = ['Alkapuri', 'Gotri', 'Karelibaug', 'Manjalpur', 'Sama', 'Waghodia Road']
const roles = [
  ['Super Admin', 'Full access, administrator roles and security settings'],
  ['Membership Admin', 'Registrations and member profiles'],
  ['Event Admin', 'Events, registrations and announcements'],
]

export function AccessPage() {
  return <><div className="admin-page-heading"><div><p className="eyebrow"><span /> Configuration</p><h1>Access and areas</h1><p>Review administrator roles and the Vadodara areas used by the member directory.</p></div></div><div className="admin-dashboard-grid"><section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">Permissions</p><h2>Administrator roles</h2></div><UserCog /></div><div className="admin-role-list">{roles.map(([name, description]) => <article key={name}><span><ShieldCheck /></span><div><strong>{name}</strong><small>{description}</small></div></article>)}</div></section><section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">Directory filters</p><h2>Vadodara areas</h2></div><MapPin /></div><div className="admin-area-list">{areas.map(area => <span key={area}><MapPin /> {area}</span>)}</div><button className="button button-outline">Manage directory areas</button></section></div></>
}
