import { ArrowRight, Heart, LockKeyhole, MapPin } from "lucide-react";
import { events } from "../data/events";

type EventsSectionProps = {
  canRegister: boolean;
  onNotice: (message: string) => void;
  onRequireAccess: () => void;
};

export function EventsSection({
  canRegister,
  onNotice,
  onRequireAccess,
}: EventsSectionProps) {
  return (
    <section className="events-section page-shell" id="events">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span /> Vadodara coming together
          </p>
          <h2>Local community events</h2>
          <p>
            Event details are public. Registration and saved events are
            available to approved members.
          </p>
        </div>
        <a className="text-button" href="#events">
          View full calendar <ArrowRight size={17} />
        </a>
      </div>
      <div className="event-grid">
        {events.map((event) => (
          <article className="event-card" key={event.title}>
            <div className="event-date">
              <strong>{event.day}</strong>
              <span>{event.month}</span>
            </div>
            <div className="event-content">
              <span className="event-tag">{event.tag}</span>
              <h3>{event.title}</h3>
              <p>{event.detail}</p>
              <span className="event-place">
                <MapPin size={15} /> {event.location}
              </span>
            </div>
            <button
              className="round-link"
              onClick={() =>
                canRegister
                  ? onNotice(`Saved “${event.title}” to your events.`)
                  : onRequireAccess()
              }
              aria-label={
                canRegister
                  ? `Save ${event.title}`
                  : "Sign in to save this event"
              }
            >
              {canRegister ? <Heart size={17} /> : <LockKeyhole size={15} />}
            </button>
          </article>
        ))}
      </div>
      {!canRegister && (
        <div className="events-member-note">
          <LockKeyhole />{" "}
          <span>
            <strong>Want to attend?</strong> Approved members can register and
            save events.
          </span>
          <button onClick={onRequireAccess}>
            Member access <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
}
