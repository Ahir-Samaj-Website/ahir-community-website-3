import {
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
export function HeroSection() {
  return (
    <section className="hero hero-new page-shell">
      <div className="hero-copy">
        <p className="hero-kicker">
          <Sparkles /> Vadodara's Ahir community
        </p>
        <h1>
          One community.
          <br />
          <em>Every family.</em>
          <br />
          Always connected.
        </h1>
        <p className="hero-lead">
          Celebrate our shared identity, discover gatherings across Vadodara and
          stay connected to the people and traditions that bring us together.
        </p>
        <div className="hero-actions">
          <a className="button button-solid button-large" href="#events">
            Explore community events <ArrowRight size={18} />
          </a>
          <a className="text-button" href="#about">
            <Users size={18} /> About our community
          </a>
        </div>
        <div className="hero-trust">
          <span>
            <ShieldCheck />
          </span>
          <div>
            <strong>A safe community space</strong>
            <small>
              Personal member information stays inside the separate member
              portal.
            </small>
          </div>
        </div>
      </div>
      <div
        className="community-visual"
        aria-label="Vadodara community network illustration"
      >
        <div className="visual-glow" />
        <div className="network-ring ring-one" />
        <div className="network-ring ring-two" />
        <div className="community-core">
          <span className="brand-emblem-core">
            <img
              src="/images/ahir-samaj-vadodara-logo.png"
              alt="Ahir Samaj Vadodara logo"
            />
          </span>
          <small>Vadodara</small>
          <strong>Ahir Samaj</strong>
          <em>
            <Check /> Our community
          </em>
        </div>
        <div className="network-chip chip-members">
          <Users />
          <span>
            <strong>Vadodara families</strong>
            <small>Connected locally</small>
          </span>
        </div>
        <div className="network-chip chip-family">
          <Network />
          <span>
            <strong>Shared heritage</strong>
            <small>Across generations</small>
          </span>
        </div>
        <div className="network-chip chip-events">
          <CalendarDays />
          <span>
            <strong>Local events</strong>
            <small>Come together</small>
          </span>
        </div>
        <div className="network-chip chip-location">
          <MapPin />
          <span>
            <strong>Across Vadodara</strong>
            <small>Area by area</small>
          </span>
        </div>
        <div className="network-dot dot-one" />
        <div className="network-dot dot-two" />
        <div className="network-dot dot-three" />
      </div>
    </section>
  );
}
