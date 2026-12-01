import { ArrowRight, Sparkles } from "lucide-react";

export function JoinBanner({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="join-banner">
      <div>
        <span className="spark">
          <Sparkles />
        </span>
        <p className="eyebrow light">There is a place for you in Vadodara</p>
        <h2>
          Bring your family story
          <br />
          <em>into our local community.</em>
        </h2>
        <p>Join approved Ahir Samaj members living across Vadodara.</p>
        <button className="button button-cream button-large" onClick={onJoin}>
          Create my profile <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
