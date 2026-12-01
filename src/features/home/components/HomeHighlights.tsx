import {
  ArrowUpRight,
  CalendarHeart,
  HeartHandshake,
  Landmark,
  MapPinned,
  ShieldCheck,
} from "lucide-react";
const highlights = [
  {
    icon: Landmark,
    number: "01",
    title: "Celebrate our heritage",
    text: "Share the culture, values and traditions that connect Ahir families across Vadodara.",
    href: "#about",
    label: "Our community",
  },
  {
    icon: CalendarHeart,
    number: "02",
    title: "Gather in Vadodara",
    text: "Discover social, cultural and service events happening in our local community.",
    href: "#events",
    label: "See events",
  },
  {
    icon: HeartHandshake,
    number: "03",
    title: "Grow together",
    text: "Support local youth, professionals, elders and families through meaningful community initiatives.",
    href: "#about",
    label: "Learn more",
  },
];
export function HomeHighlights() {
  return (
    <section className="home-highlights page-shell">
      <div className="home-highlights-heading">
        <div>
          <p className="eyebrow">
            <span /> Built for belonging
          </p>
          <h2>
            A digital home for
            <br />
            <em>our Vadodara community.</em>
          </h2>
        </div>
        <div className="home-local-note">
          <MapPinned />
          <span>
            <strong>Made for Vadodara</strong>
            <small>
              Local people, traditions and gatherings in one welcoming place.
            </small>
          </span>
        </div>
      </div>
      <div className="highlight-grid">
        {highlights.map(({ icon: Icon, number, title, text, href, label }) => (
          <article key={title}>
            <span className="highlight-number">{number}</span>
            <i>
              <Icon />
            </i>
            <h3>{title}</h3>
            <p>{text}</p>
            <a href={href}>
              {label}
              <ArrowUpRight />
            </a>
          </article>
        ))}
      </div>
      <div className="public-privacy-note">
        <ShieldCheck />
        <p>
          <strong>
            The public website contains no private member records.
          </strong>{" "}
          Directory, profiles and family management live on a dedicated,
          approval-protected member page.
        </p>
      </div>
    </section>
  );
}
