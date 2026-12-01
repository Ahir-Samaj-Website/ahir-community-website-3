import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Images,
  MapPin,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  galleryItems,
  leaders,
  publicEvents,
  type PublicEvent,
} from "../data/publicContent";

type Props = {
  canRegister: boolean;
  onNotice: (message: string) => void;
  onMemberAccess: () => void;
};
type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const quickLinks = [
  {
    label: "Discover our story",
    note: "History, purpose and leadership",
    href: "#about",
    icon: Users,
  },
  {
    label: "Explore upcoming events",
    note: "Gatherings across Vadodara",
    href: "#events",
    icon: CalendarDays,
  },
  {
    label: "View community moments",
    note: "Photos, videos and albums",
    href: "#gallery",
    icon: Images,
  },
  {
    label: "Open member portal",
    note: "Directory and family workspace",
    href: "#members",
    icon: ShieldCheck,
  },
];
const stats = [
  { target: 1250, suffix: "+", label: "Registered members" },
  { target: 420, suffix: "+", label: "Connected families" },
  { target: 36, suffix: "", label: "Events organized" },
  { target: 18, suffix: "", label: "Social initiatives" },
];
const monthIndex: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function eventTimestamp(event?: PublicEvent) {
  if (!event) return Date.now();
  const dateMatch = event.date.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  const timeMatch = event.time
    .split("–")[0]
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!dateMatch || !timeMatch) return new Date(event.date).getTime();
  let hour = Number(timeMatch[1]) % 12;
  if (timeMatch[3].toUpperCase() === "PM") hour += 12;
  return new Date(
    Number(dateMatch[3]),
    monthIndex[dateMatch[2].toLowerCase()] ?? 0,
    Number(dateMatch[1]),
    hour,
    Number(timeMatch[2]),
  ).getTime();
}
function countdownTo(target: number): Countdown {
  const total = Math.max(0, target - Date.now());
  return {
    days: Math.floor(total / 86400000),
    hours: Math.floor(total / 3600000) % 24,
    minutes: Math.floor(total / 60000) % 60,
    seconds: Math.floor(total / 1000) % 60,
  };
}
function displayNumber(value: number) {
  return value.toLocaleString("en-IN");
}

export function HomePage({ canRegister, onNotice, onMemberAccess }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const upcoming = useMemo(
    () =>
      publicEvents.filter((event) => event.status === "upcoming").slice(0, 3),
    [],
  );
  const nextEvent = upcoming[0];
  const nextEventTime = useMemo(() => eventTimestamp(nextEvent), [nextEvent]);
  const [countdown, setCountdown] = useState(() => countdownTo(nextEventTime));
  const [statValues, setStatValues] = useState(() => stats.map(() => 0));
  const [selectedGallery, setSelectedGallery] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(
      () => setCountdown(countdownTo(nextEventTime)),
      60000,
    );
    return () => window.clearInterval(timer);
  }, [nextEventTime]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("home-motion-ready");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const elements = [...root.querySelectorAll<HTMLElement>(".home-reveal")];
    if (reduced) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -45px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const section = statsRef.current;
    if (!section) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    const run = () => {
      if (reduced) {
        setStatValues(stats.map((item) => item.target));
        return;
      }
      const started = performance.now();
      const duration = 1450;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - started) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setStatValues(stats.map((item) => Math.round(item.target * eased)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (selectedGallery === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedGallery(null);
      if (event.key === "ArrowRight")
        setSelectedGallery((current) =>
          current === null ? 0 : (current + 1) % 3,
        );
      if (event.key === "ArrowLeft")
        setSelectedGallery((current) =>
          current === null ? 0 : (current + 2) % 3,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedGallery]);

  const revealStyle = (index: number) =>
    ({ "--home-delay": `${index * 90}ms` }) as CSSProperties;
  const activeGallery =
    selectedGallery === null ? null : galleryItems.slice(0, 3)[selectedGallery];
  return (
    <main className="home-v2 home-reimagined" ref={rootRef}>
      <section className="tribal-home-hero">
        <div className="krishna-hero-background" aria-hidden="true" />
        <span className="tribal-spark spark-one" aria-hidden="true">
          +
        </span>
        <span className="tribal-spark spark-two" aria-hidden="true">
          +
        </span>
        <span className="tribal-spark spark-three" aria-hidden="true">
          +
        </span>
        <div className="tribal-hero-copy page-shell">
          <p className="tribal-hero-kicker" lang="gu">
            જય દ્વારકાધીશ
          </p>
          <h1>
            <span>Welcome</span>
            <span>to Vadodara</span>
            <span>Ahir Samaj</span>
          </h1>
          <p className="tribal-hero-lead">
            Rooted in heritage and united in purpose, Vadodara’s Ahir community
            grows through seva, learning and celebration.
          </p>
          <div className="tribal-hero-actions">
            <a className="dw-ref-button" href="#events">
              See upcoming events
            </a>
            <button className="dw-ref-button outline" onClick={onMemberAccess}>
              Find a member
            </button>
          </div>
        </div>
        <div className="krishna-hero-focus" aria-hidden="true">
          <span className="krishna-mandala-motion" />
          <span className="krishna-horizon-glow" />
          <span className="krishna-fireflies">
            {Array.from({ length: 6 }, (_, index) => (
              <i key={index} />
            ))}
          </span>
        </div>
        <div className="tribal-hero-meta" aria-label="Community information">
          <span>
            <strong>1,250+</strong>
            <small>registered members</small>
            <i aria-hidden="true">•••••••</i>
          </span>
          <span>
            <small>Next gathering in</small>
            <strong>
              {countdown.days}d {String(countdown.hours).padStart(2, "0")}h{" "}
              {String(countdown.minutes).padStart(2, "0")}m
            </strong>
          </span>
        </div>
      </section>
      <section className="stats-v2 home-reveal" ref={statsRef}>
        <div className="page-shell">
          <div className="stats-heading">
            <p className="section-kicker light">Community overview</p>
            <h2>
              Growing together,
              <br />
              year after year.
            </h2>
            <small>Illustrative figures for the website preview</small>
          </div>
          <div className="stats-grid-v2">
            {stats.map((item, index) => (
              <article
                key={item.label}
                className="home-reveal"
                style={revealStyle(index)}
              >
                <strong>
                  {displayNumber(statValues[index])}
                  {item.suffix}
                </strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="home-quick-links"
        className="quick-nav-v2 page-shell home-reveal home-stagger"
        aria-label="Quick navigation"
      >
        {quickLinks.map(({ label, note, href, icon: Icon }, index) => (
          <a href={href} key={label} style={revealStyle(index)}>
            <Icon />
            <span>
              <strong>{label}</strong>
              <small>{note}</small>
            </span>
            <ArrowRight className="quick-link-arrow" />
          </a>
        ))}
      </section>
      <section className="home-marquee" aria-label="Community values">
        <div>
          {Array.from({ length: 4 }, (_, group) => (
            <span
              className="marquee-repeat"
              aria-hidden={group > 0 || undefined}
              key={group}
            >
              <span>Unity</span>
              <b>•</b>
              <span>Culture</span>
              <b>•</b>
              <span>Service</span>
              <b>•</b>
              <span>Education</span>
              <b>•</b>
              <span>Family</span>
              <b>•</b>
            </span>
          ))}
        </div>
      </section>

      <section className="home-about-v2 page-shell home-reveal">
        <div className="home-about-art">
          <span className="heritage-aura" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="heritage-value value-one" aria-hidden="true">
            Heritage
          </span>
          <span className="heritage-value value-two" aria-hidden="true">
            Unity
          </span>
          <span className="heritage-value value-three" aria-hidden="true">
            Service
          </span>
          <span className="heritage-value value-four" aria-hidden="true">
            Progress
          </span>
          <span className="heritage-seal brand-emblem-large">
            <img
              src="/images/ahir-samaj-vadodara-logo.png"
              alt="Ahir Samaj Vadodara logo"
            />
          </span>
          <div className="heritage-message">
            <small>Serving Vadodara</small>
            <strong>
              Unity in heritage.
              <br />
              Progress through service.
            </strong>
          </div>
          <span className="heritage-founded">
            Community · Culture · Connection
          </span>
        </div>
        <div className="home-about-copy">
          <p className="section-kicker">About Ahir Samaj Vadodara</p>
          <h2>
            A community that honours where we come from—and invests in where we
            are going.
          </h2>
          <p>
            We connect families, support education, celebrate our culture and
            create opportunities for people to contribute. Elders, youth,
            professionals and volunteers all have a place in shaping our shared
            future.
          </p>
          <div className="vision-statement">
            <HeartHandshake />
            <div>
              <strong>Our community vision</strong>
              <p>
                Build a united, capable and compassionate community where
                heritage guides progress and every family can thrive.
              </p>
            </div>
          </div>
          <a className="text-link-v2 home-arrow-action" href="#about">
            Read our story <ArrowRight />
          </a>
        </div>
      </section>

      <section className="dwarka-lights page-shell home-reveal">
        <div className="dwarka-section-heading">
          <p className="section-kicker">Values that guide us</p>
          <h2>Four lights that guide us</h2>
          <p>
            Like the flag that flies above Dwarka, these values stay visible for
            every generation.
          </p>
        </div>
        <div className="dwarka-light-grid">
          {[
            ["ભક્તિ", "Devotion", "Faith that keeps us humble and together."],
            ["સેવા", "Seva", "Serving others with open hands."],
            ["શિક્ષણ", "Education", "Learning that lifts every generation."],
            ["સંસ્કાર", "Sanskar", "Values passed from elders to children."],
          ].map(([gu, en, copy], index) => (
            <article
              className="home-reveal"
              style={revealStyle(index)}
              key={en}
            >
              <span aria-hidden="true">{index + 1}</span>
              <strong lang="gu">{gu}</strong>
              <h3>{en}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="updates-v2 page-shell home-reveal">
        <div className="updates-heading">
          <div>
            <p className="section-kicker">Latest announcements</p>
            <h2>What’s happening in our community</h2>
          </div>
        </div>
        <div className="announcement-layout">
          <article className="announcement-featured home-reveal">
            <span>
              <Bell />
              Important update
            </span>
            <h3>Membership verification camp</h3>
            <p>
              Community volunteers will help families complete profile
              verification and understand privacy settings.
            </p>
            <div>
              <Clock3 />
              <strong>Sunday · 10:00 AM</strong>
              <MapPin />
              <strong>Akota Community Hall</strong>
            </div>
          </article>
          <div className="announcement-list">
            {[
              [
                "28 NOV",
                "Community",
                "Volunteer registrations open for the winter seva programme",
              ],
              [
                "02 DEC",
                "Education",
                "Applications invited for the student mentorship circle",
              ],
              [
                "05 DEC",
                "Events",
                "Community Milan participation closes this week",
              ],
            ].map(([date, category, title], index) => (
              <article
                className="home-reveal"
                style={revealStyle(index)}
                key={date}
              >
                <time>{date}</time>
                <div>
                  <small>{category}</small>
                  <strong>{title}</strong>
                </div>
                <ArrowRight />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="events-preview-v2 home-reveal">
        <div className="events-wave" aria-hidden="true" />
        <div className="page-shell">
          <div className="section-heading-v2">
            <div>
              <p className="section-kicker light">Upcoming events</p>
              <h2>Come together in Vadodara</h2>
              <p>Community experiences designed for every age and interest.</p>
            </div>
            <a
              className="button button-light-outline home-arrow-action"
              href="#events"
            >
              View all events <ArrowRight />
            </a>
          </div>
          <div className="events-grid-v2">
            {upcoming.map((event, index) => (
              <article
                key={event.id}
                className="home-reveal"
                style={revealStyle(index)}
              >
                <div className="event-photo-v2">
                  <img src={event.image} alt="" loading="lazy" />
                  <div className="event-photo-shade" />
                  <span>{event.category}</span>
                  <time>
                    <strong>{event.day}</strong>
                    {event.month}
                  </time>
                </div>
                <div className="event-info-v2">
                  <p>{event.time}</p>
                  <h3>{event.title}</h3>
                  <span>
                    <MapPin />
                    {event.venue}
                  </span>
                  <div>
                    <a className="home-arrow-action" href="#events">
                      View details <ArrowRight />
                    </a>
                    <button
                      className="home-arrow-action"
                      onClick={() =>
                        canRegister
                          ? onNotice(
                            "Registration saved for “" + event.title + "”.",
                          )
                          : onMemberAccess()
                      }
                    >
                      {canRegister ? "Register" : "Member access"}{" "}
                      <ArrowRight />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="people-v2 page-shell home-reveal">
        <div className="section-heading-v2 dark">
          <div>
            <p className="section-kicker">Featured community members</p>
            <h2>Leadership grounded in service</h2>
            <p>Public committee profiles shared with consent.</p>
          </div>
          <a className="text-link-v2 home-arrow-action" href="#about">
            View organization <ArrowRight />
          </a>
        </div>
        <div className="people-grid-v2">
          {leaders.map((person, index) => (
            <article
              key={person.name}
              className="home-reveal"
              style={revealStyle(index)}
            >
              <span
                className="people-avatar-v2"
                style={{ background: person.color }}
              >
                {person.initials}
              </span>
              <div>
                <small>{person.role}</small>
                <h3>{person.name}</h3>
                <p>
                  <MapPin />
                  {person.area}, Vadodara
                </p>
              </div>
              <ArrowRight />
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-strip-v2 page-shell home-reveal">
        <div>
          <p className="section-kicker">From our gallery</p>
          <h2>Moments that bring us closer</h2>
          <a className="text-link-v2 home-arrow-action" href="#gallery">
            Explore all albums <ArrowRight />
          </a>
        </div>
        {galleryItems.slice(0, 3).map((item, index) => (
          <a
            href="#gallery"
            className="home-gallery-card home-reveal"
            style={revealStyle(index)}
            key={item.id}
            onClick={(event) => {
              event.preventDefault();
              setSelectedGallery(index);
            }}
            aria-label={`Open ${item.title} in gallery lightbox`}
          >
            <img src={item.image} alt={item.title} loading="lazy" />
            <span className="home-gallery-shade" />
            <span className="home-gallery-caption">
              <small>{item.album}</small>
              <strong>{item.title}</strong>
              <em>
                View moment <ArrowRight />
              </em>
            </span>
          </a>
        ))}
      </section>

      <section className="dwarka-join page-shell home-reveal">
        <span className="dwarka-join-chakra" aria-hidden="true" />
        <div>
          <p className="section-kicker light">Our community, our home</p>
          <h2>Join Vadodara’s Ahir family</h2>
          <p>
            Register, get verified and connect with events, mentors and
            neighbours.
          </p>
          <div>
            <button className="button button-solid" onClick={onMemberAccess}>
              Join the community
            </button>
            <a className="button button-outline" href="#about">
              Our story
            </a>
          </div>
        </div>
      </section>

      <section className="contact-v2 home-reveal">
        <div className="page-shell">
          <div>
            <p className="section-kicker light">Contact information</p>
            <h2>Have a question or want to contribute?</h2>
            <p>
              Our community committee is here to help with membership, events
              and local initiatives.
            </p>
          </div>
          <div className="contact-details-v2">
            <span>
              <MapPin />
              <small>Community office</small>
              <strong>Akota, Vadodara, Gujarat</strong>
            </span>
            <span>
              <Clock3 />
              <small>Office hours</small>
              <strong>Sunday · 10:00 AM–1:00 PM</strong>
            </span>
            <a
              className="button button-cream button-large home-arrow-action"
              href="#contact"
            >
              Contact the committee <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {activeGallery && (
        <div
          className="home-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeGallery.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedGallery(null);
          }}
        >
          <button
            className="home-lightbox-close"
            onClick={() => setSelectedGallery(null)}
            aria-label="Close gallery lightbox"
          >
            <X />
          </button>
          <button
            className="home-lightbox-nav previous"
            onClick={() =>
              setSelectedGallery((current) =>
                current === null ? 0 : (current + 2) % 3,
              )
            }
            aria-label="Previous gallery image"
          >
            <ChevronLeft />
          </button>
          <figure>
            <img src={activeGallery.image} alt={activeGallery.title} />
            <figcaption>
              <small>
                {activeGallery.album} · {activeGallery.date}
              </small>
              <strong>{activeGallery.title}</strong>
              <a href="#gallery" onClick={() => setSelectedGallery(null)}>
                Open full gallery <ArrowRight />
              </a>
            </figcaption>
          </figure>
          <button
            className="home-lightbox-nav next"
            onClick={() =>
              setSelectedGallery((current) =>
                current === null ? 0 : (current + 1) % 3,
              )
            }
            aria-label="Next gallery image"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </main>
  );
}
