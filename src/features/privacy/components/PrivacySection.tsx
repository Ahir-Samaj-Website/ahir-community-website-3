import { Check, Eye, EyeOff, ShieldCheck, Users } from "lucide-react";

export function PrivacySection({
  onOpenPrivacy,
}: {
  onOpenPrivacy: () => void;
}) {
  return (
    <section className="privacy-section page-shell" id="about">
      <div className="privacy-art">
        <div className="shield">
          <ShieldCheck />
        </div>
        <span className="privacy-chip chip-one">
          <EyeOff /> Phone hidden
        </span>
        <span className="privacy-chip chip-two">
          <Eye /> City visible
        </span>
        <span className="privacy-chip chip-three">
          <Users /> Members only
        </span>
      </div>
      <div className="privacy-copy">
        <p className="eyebrow">
          <span /> Privacy by choice
        </p>
        <h2>
          Your profile.
          <br />
          <em>Your boundaries.</em>
        </h2>
        <p>
          Share only what feels right. Each profile field can be visible to
          everyone in the community, connections only, or just you.
        </p>
        <div className="privacy-points">
          <span>
            <Check /> Phone hidden by default
          </span>
          <span>
            <Check /> Admin-reviewed profiles
          </span>
          <span>
            <Check /> Change settings anytime
          </span>
        </div>
        <button className="button button-solid" onClick={onOpenPrivacy}>
          <ShieldCheck size={17} /> See privacy controls
        </button>
      </div>
    </section>
  );
}
