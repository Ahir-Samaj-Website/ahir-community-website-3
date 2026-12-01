import { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, MapPin, Search, SlidersHorizontal, Users } from 'lucide-react'
import { Modal } from '../../../shared/components/feedback/Modal'
import { StyledSelect } from '../../../shared/components/StyledSelect'
import { usePageReveal } from '../../../shared/hooks/usePageReveal'
import { publicEvents, type PublicEvent } from '../../content/data/publicContent'

type Props = {
  canRegister: boolean
  onRegister: (event: PublicEvent) => void
}

const categories = ['All', 'Cultural', 'Religious', 'Social', 'Educational', 'Sports']

export function EventsPage({ canRegister, onRegister }: Props) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<PublicEvent | null>(null)

  const filtered = useMemo(
    () => publicEvents.filter(event =>
      event.status === tab &&
      (category === 'All' || event.category === category) &&
      `${event.title} ${event.venue}`.toLowerCase().includes(query.toLowerCase()),
    ),
    [tab, category, query],
  )

  const pageRef = usePageReveal([tab, category, query])
  const eventCount = (status: 'upcoming' | 'past') => publicEvents.filter(event => event.status === status).length

  return (
    <main ref={pageRef} className="public-page events-page modern-public-page events-page-v3">
      <section className="page-hero events-page-hero">
        <div className="page-shell">
          <p className="eyebrow light"><span /> Community calendar</p>
          <h1>Gather. Celebrate.<br /><em>Grow together.</em></h1>
          <p>Discover cultural, social, educational, religious and sports activities across Vadodara.</p>
        </div>
      </section>

      <section className="events-browser page-shell">
        <div className="events-browser-heading">
          <div>
            <p className="events-section-kicker">Community experiences</p>
            <h2>Find your next gathering</h2>
            <p>Meet neighbours, celebrate our heritage and learn together.</p>
          </div>
          <div className="events-tabs" role="tablist" aria-label="Event timeframe">
            <button type="button" className={tab === 'upcoming' ? 'active' : ''} onClick={() => setTab('upcoming')} role="tab" aria-selected={tab === 'upcoming'}>
              Upcoming <span>{eventCount('upcoming')}</span>
            </button>
            <button type="button" className={tab === 'past' ? 'active' : ''} onClick={() => setTab('past')} role="tab" aria-selected={tab === 'past'}>
              Past <span>{eventCount('past')}</span>
            </button>
          </div>
        </div>

        <div className="event-discovery-panel">
          <label className="event-search-field">
            <span className="event-field-icon"><Search /></span>
            <span className="event-field-stack"><small>Search events</small><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Event name or venue" /></span>
          </label>
          <label className="event-category-field">
            <span className="event-field-icon"><SlidersHorizontal /></span>
            <span className="event-field-stack"><small>Category</small><StyledSelect className="event-category-select" value={category} onValueChange={setCategory} ariaLabel="Event category">
              {categories.map(item => <option key={item}>{item}</option>)}
            </StyledSelect></span>
          </label>
        </div>

        <div className="event-category-chips" aria-label="Event categories">
          {categories.map(item => (
            <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>
              {item}
            </button>
          ))}
        </div>

        <div className="event-results-line">
          <p><strong>{filtered.length}</strong> {tab === 'upcoming' ? 'upcoming' : 'past'} {filtered.length === 1 ? 'event' : 'events'}</p>
          {(query || category !== 'All') && <button type="button" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button>}
        </div>

        <div className="event-browser-grid">
          {filtered.map(event => (
            <article key={event.id}>
              <div className="event-image" style={{ backgroundImage: `linear-gradient(180deg, transparent, #102f27bb), url(${event.image})` }}>
                <span>{event.category}</span>
                <b><strong>{event.day}</strong>{event.month}</b>
              </div>
              <div className="event-card-body">
                <small>{event.date}</small>
                <h2>{event.title}</h2>
                <p>{event.description}</p>
                <div className="event-card-facts">
                  <span><Clock3 />{event.time}</span>
                  <span><MapPin />{event.venue}</span>
                </div>
                <button type="button" onClick={() => setSelected(event)}>View event details <ArrowRight /></button>
              </div>
            </article>
          ))}
        </div>

        {!filtered.length && <div className="empty-state"><CalendarDays /><h3>No matching events</h3><p>Try another category or search term.</p></div>}
      </section>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && <div className="event-detail">
          <div className="event-detail-image" style={{ backgroundImage: `linear-gradient(180deg, transparent, #102f27cc), url(${selected.image})` }}>
            <span>{selected.category}</span><h2>{selected.title}</h2>
          </div>
          <div className="event-detail-body">
            <div className="event-detail-facts">
              <span><CalendarDays /><small>Date</small><strong>{selected.date}</strong></span>
              <span><Clock3 /><small>Time</small><strong>{selected.time}</strong></span>
              <span><MapPin /><small>Venue</small><strong>{selected.venue}</strong></span>
            </div>
            <p>{selected.description}</p>
            {selected.status === 'upcoming'
              ? <button className="button button-solid button-large full-width" onClick={() => onRegister(selected)}><Users />{canRegister ? 'Register for this event' : 'Member login to participate'}</button>
              : <p className="past-event-note">This event has concluded. Browse the gallery for community moments.</p>}
          </div>
        </div>}
      </Modal>
    </main>
  )
}
