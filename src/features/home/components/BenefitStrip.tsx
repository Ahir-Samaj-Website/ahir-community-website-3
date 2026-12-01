import { Eye, GitFork, ShieldCheck } from "lucide-react";

export function BenefitStrip() {
  return (
    <section className="benefit-strip">
      <div>
        <ShieldCheck />
        <span>
          <strong>Member approved</strong>
          <small>Every profile is reviewed</small>
        </span>
      </div>
      <div>
        <Eye />
        <span>
          <strong>You choose visibility</strong>
          <small>Control every personal field</small>
        </span>
      </div>
      <div>
        <GitFork />
        <span>
          <strong>Family connections</strong>
          <small>Build your family tree</small>
        </span>
      </div>
    </section>
  );
}
